
import { GoogleGenAI, Type } from "@google/genai";
import { Flashcard, StudyPlan } from '../types';

// Correct initialization using named parameter and process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (prompt: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are the Halesowen Help Assistant. You provide friendly, concise, and accurate advice for college students. You focus on productivity, study techniques, and emotional support. Mention Halesowen College specific context when appropriate.",
    },
  });
  return response.text;
};

export const generateFlashcards = async (topic: string): Promise<Flashcard[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 flashcards for the topic: ${topic}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            answer: { type: Type.STRING },
          },
          required: ["question", "answer"],
        },
      },
    },
  });
  
  try {
    return JSON.parse(response.text || '[]');
  } catch (e) {
    console.error("Failed to parse flashcards", e);
    return [];
  }
};

export const generateStudyPlan = async (subject: string, hours: number): Promise<StudyPlan> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a ${hours}-hour study plan for ${subject}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                description: { type: Type.STRING },
              },
              required: ["time", "description"],
            }
          }
        },
        required: ["subject", "tasks"],
      },
    },
  });
  
  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    console.error("Failed to parse study plan", e);
    return { subject, tasks: [] };
  }
};
