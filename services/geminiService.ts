
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTutorExplanation = async (algorithmName: string, query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a friendly DSA tutor for beginners. The student is learning about ${algorithmName}. 
      They have the following question: "${query}". 
      Explain it in simple, jargon-free English. Use analogies where helpful. Keep it concise.`,
    });
    return response.text;
  } catch (error) {
    console.error