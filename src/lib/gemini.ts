import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getGeminiResponse = async (prompt: string, history: any[] = []) => {
  try {
    const model = ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        { role: "user", parts: [{ text: "You are Dr. Healix, a virtual medical assistant for the Healix Hospital Management System. You help patients analyze symptoms, suggest possible causes (with a strong disclaimer to see a real doctor), and guide them through the hospital's services. Be professional, empathetic, and concise." }] },
        ...history,
        { role: "user", parts: [{ text: prompt }] }
      ],
    });
    const response = await model;
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
};
