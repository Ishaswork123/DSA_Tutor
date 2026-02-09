
import { GoogleGenAI } from "@google/genai";

export const getTutorExplanation = async (algorithmName: string, query: string) => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey || apiKey === 'your_api_key_here') {
    return "The AI Tutor is currently offline because no Gemini API Key was found. However, you can still use the 'Concept', 'Python Source', and 'Interactive Viz' tabs to learn this algorithm!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a friendly DSA tutor for beginners. The student is learning about ${algorithmName}. 
      They have the following question: "${query}". 
      Explain it in simple, jargon-free English. Use analogies where helpful. Keep it concise.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Tutor Error:", error);
    return "I'm having trouble connecting to the brain at the moment. Please try again later or check your API key configuration.";
  }
};
