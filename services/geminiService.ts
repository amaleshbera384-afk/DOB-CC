import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AiInsights } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const insightSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    historicalEvents: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3 short, interesting historical events that happened on this specific month and day in history.",
    },
    generationFact: {
      type: Type.STRING,
      description: "A fun fact about the generation this person belongs to based on their birth year.",
    },
    personalityTrait: {
      type: Type.STRING,
      description: "A lighthearted personality archetype or trait often associated with this zodiac/birth date (astrology-lite).",
    },
    famousSharers: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Names of 3 famous people who share this birthday (month/day).",
    },
  },
  required: ["historicalEvents", "generationFact", "personalityTrait", "famousSharers"],
};

export const fetchBirthDateInsights = async (birthDate: Date): Promise<AiInsights> => {
  const dateString = birthDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  
  const prompt = `
    The user was born on ${dateString}. 
    Provide fun, engaging insights about this date. 
    Keep the tone celebratory and interesting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: insightSchema,
        systemInstruction: "You are a witty and knowledgeable historian and astrologer.",
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AiInsights;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};