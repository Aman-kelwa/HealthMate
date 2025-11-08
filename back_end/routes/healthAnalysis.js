import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/analyze", async (req, res) => {
  const { symptoms, patientData } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Free/fast model
      messages: [
        {
          role: "system",
          content:
            "You are an AI medical assistant. Analyze symptoms and provide possible causes, advice, and when to see a doctor.",
        },
        {
          role: "user",
          content: `Analyze these symptoms: ${symptoms}. Patient data: ${JSON.stringify(
            patientData
          )}`,
        },
      ],
    });

    const aiMessage = response.choices[0].message.content;
    res.json({ reply: aiMessage });
  } catch (error) {
    console.error("OpenAI API error:", error);
    res.status(500).json({
      reply: "Sorry, I encountered an issue analyzing your symptomsss.",
    });
  }
});

export default router;
