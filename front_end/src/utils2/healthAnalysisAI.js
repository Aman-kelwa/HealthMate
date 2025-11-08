import openai from "./openaiClient";

/**
 * Analyzes health symptoms and provides disease assessment using GPT-5
 * @param {string} symptoms - User's symptom description
 * @param {Object} patientData - Additional patient data (age, gender, medical history)
 * @returns {Promise<Object>} Comprehensive health analysis
 */
// export async function analyzeHealthSymptoms(symptoms, patientData = {}) {
//   try {
//     const response = await openai?.chat?.completions?.create({
//       model: "gpt-5",
//       messages: [
//         {
//           role: "system",
//           content: `You are an advanced AI medical assistant specialized in symptom analysis and health assessment. Provide comprehensive analysis including potential conditions, nutrition recommendations, and treatment suggestions. Always emphasize the importance of consulting healthcare professionals.`,
//         },
//         {
//           role: "user",
//           content: `Analyze these symptoms: ${symptoms}. Patient info: ${JSON.stringify(
//             patientData
//           )}`,
//         },
//       ],
//       response_format: {
//         type: "json_schema",
//         json_schema: {
//           name: "health_analysis",
//           schema: {
//             type: "object",
//             properties: {
//               potential_conditions: {
//                 type: "array",
//                 items: {
//                   type: "object",
//                   properties: {
//                     condition: { type: "string" },
//                     probability: { type: "number" },
//                     severity: { type: "string" },
//                     description: { type: "string" },
//                   },
//                 },
//               },
//               nutrition_recommendations: {
//                 type: "array",
//                 items: {
//                   type: "object",
//                   properties: {
//                     nutrient: { type: "string" },
//                     recommendation: { type: "string" },
//                     dosage: { type: "string" },
//                     reason: { type: "string" },
//                   },
//                 },
//               },
//               lifestyle_changes: {
//                 type: "array",
//                 items: { type: "string" },
//               },
//               warning_signs: {
//                 type: "array",
//                 items: { type: "string" },
//               },
//               next_steps: { type: "string" },
//               confidence_level: { type: "number" },
//             },
//             required: [
//               "potential_conditions",
//               "nutrition_recommendations",
//               "confidence_level",
//             ],
//             additionalProperties: false,
//           },
//         },
//       },
//       reasoning_effort: "high",
//       verbosity: "high",
//     });

//     return JSON.parse(response?.choices?.[0]?.message?.content);
//   } catch (error) {
//     console.error("Error in health symptom analysis:", error);
//     throw error;
//   }
// }

/**
 * Calls backend API to analyze health symptoms.
 * The backend will handle OpenAI securely.
 */
export async function analyzeHealthSymptoms(symptoms, patientData = {}) {
  try {
    const response = await fetch("http://localhost:5000/api/health/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptoms, patientData }),
    });

    if (!response.ok) {
      throw new Error("Failed to analyze symptoms");
    }

    return await response.json();
  } catch (error) {
    console.error("Error analyzing symptoms:", error);
    return {
      error:
        "Sorry, I encountered an issue analyzing your symptoms. Please try again later.",
    };
  }
}

/**
 * Provides personalized nutrition analysis based on symptoms
 * @param {Object} symptomData - Analyzed symptom data
 * @param {Object} dietaryInfo - User's dietary information
 * @returns {Promise<Object>} Nutrition analysis and recommendations
 */
export async function analyzeNutritionNeeds(symptomData, dietaryInfo = {}) {
  try {
    const response = await openai?.chat?.completions?.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content:
            "You are a clinical nutritionist AI specializing in therapeutic nutrition for symptom management and disease prevention. Provide evidence-based nutritional recommendations.",
        },
        {
          role: "user",
          content: `Based on these symptoms and conditions: ${JSON.stringify(
            symptomData
          )}, and dietary information: ${JSON.stringify(
            dietaryInfo
          )}, provide comprehensive nutrition analysis.`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "nutrition_analysis",
          schema: {
            type: "object",
            properties: {
              deficiency_analysis: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    nutrient: { type: "string" },
                    deficiency_level: { type: "string" },
                    symptoms_caused: {
                      type: "array",
                      items: { type: "string" },
                    },
                    food_sources: { type: "array", items: { type: "string" } },
                    supplement_recommendation: { type: "string" },
                  },
                },
              },
              therapeutic_foods: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    food: { type: "string" },
                    benefit: { type: "string" },
                    frequency: { type: "string" },
                  },
                },
              },
              foods_to_avoid: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    food: { type: "string" },
                    reason: { type: "string" },
                  },
                },
              },
              meal_timing: { type: "string" },
              hydration_needs: { type: "string" },
            },
            required: ["deficiency_analysis", "therapeutic_foods"],
            additionalProperties: false,
          },
        },
      },
      reasoning_effort: "medium",
      verbosity: "high",
    });

    return JSON.parse(response?.choices?.[0]?.message?.content);
  } catch (error) {
    console.error("Error in nutrition analysis:", error);
    throw error;
  }
}

/**
 * Generates a comprehensive health report with AI insights
 * @param {Object} healthData - Complete health data including symptoms, analysis, etc.
 * @returns {Promise<Object>} Comprehensive health report
 */
export async function generateHealthReport(healthData) {
  try {
    const response = await openai?.chat?.completions?.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content:
            "You are a medical report AI that creates comprehensive, professional health reports suitable for sharing with healthcare providers. Focus on clinical relevance and actionable insights.",
        },
        {
          role: "user",
          content: `Generate a comprehensive health report based on: ${JSON.stringify(
            healthData
          )}`,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "health_report",
          schema: {
            type: "object",
            properties: {
              executive_summary: { type: "string" },
              key_findings: { type: "array", items: { type: "string" } },
              risk_assessment: {
                type: "object",
                properties: {
                  high_risk: { type: "array", items: { type: "string" } },
                  medium_risk: { type: "array", items: { type: "string" } },
                  low_risk: { type: "array", items: { type: "string" } },
                },
              },
              recommendations: {
                type: "object",
                properties: {
                  immediate: { type: "array", items: { type: "string" } },
                  short_term: { type: "array", items: { type: "string" } },
                  long_term: { type: "array", items: { type: "string" } },
                },
              },
              follow_up_plan: { type: "string" },
            },
            required: ["executive_summary", "key_findings", "recommendations"],
            additionalProperties: false,
          },
        },
      },
      reasoning_effort: "high",
      verbosity: "high",
    });

    return JSON.parse(response?.choices?.[0]?.message?.content);
  } catch (error) {
    console.error("Error generating health report:", error);
    throw error;
  }
}
