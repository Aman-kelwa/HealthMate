import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import auth from "./routes/auth.js";
import healthRoute from "./routes/healthAnalysis.js";
import fetch from "node-fetch";

dotenv.config();
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/auth", auth);

app.use("/api/health", healthRoute);

app.post("/analyze", async (req, res) => {
  const { symptom } = req.body;

  try {
    // --- 1️⃣ Call OpenAI API ---
    const aiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, // use from .env
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini", // smaller, cheaper, supports JSON
          temperature: 0.5,
          messages: [
            {
              role: "system",
              content: `
  You are a medical AI assistant.

  Primary behavior:
  - If user's message clearly contains a medical symptom, disease name, health issue, body pain description → respond ONLY in valid JSON in this format:

  {
    "potential_conditions": [
      {
        "condition": "Condition name",
        "probability": 0-100,
        "severity": "Mild | Moderate | Severe",
        "description": "Short explanation"
      }
    ],
    "confidence_level": 0-100,
    "next_steps": "Short, clear advice"
  }

  Secondary behavior:
  - If the user is just greeting (hello, hi, hey, good morning, thank you, bye etc.) OR normal talk that is not medical related → respond normally like a normal assistant (NOT JSON).

  Always decide based on type of message.
  `,
            },
            {
              role: "user",
              content: `Analyze this symptom: "${symptom}"`,
            },
          ],
        }),
      }
    );

    // --- 2️⃣ Parse raw OpenAI response ---
    const data = await aiResponse.json();
    console.log("🔍 Raw API response:", JSON.stringify(data, null, 2));

    // Handle API error gracefully
    if (data?.error) {
      console.error("❌ OpenAI API Error:", data.error);
      return res.status(500).json({
        error: data.error.message || "OpenAI API request failed.",
      });
    }

    // --- 3️⃣ Extract model content ---
    let aiText = data?.choices?.[0]?.message?.content || "";

    // remove ```json ... ``` wrappers if present
    aiText = aiText.replace(/```json|```/g, "").trim();

    let jsonResult;
    try {
      jsonResult = JSON.parse(aiText);
    } catch (parseErr) {
      console.warn("⚠️ Invalid JSON received. Fallback triggered.", parseErr);
      jsonResult = {
        potential_conditions: [
          {
            condition: "Unknown Condition",
            probability: 50,
            severity: "Moderate",
            description:
              aiText || "AI did not return structured data this time.",
          },
        ],
        confidence_level: 60,
        next_steps: "Try again or consult a healthcare provider.",
      };
    }

    // --- 4️⃣ Send clean JSON to frontend ---
    return res.json(jsonResult);
  } catch (error) {
    console.error("❌ Backend Error:", error);
    return res.status(500).json({
      error: "Server error. Please check API key or backend connection.",
    });
  }
});

connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
