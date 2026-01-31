
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCareerAdvice = async (candidateName: string, targetRole: string, experience: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Candidate: ${candidateName}. Target Role: ${targetRole}. Experience: ${experience}. Provide professional career advice for this placement candidate in Kolkata. Suggest local vs overseas pros/cons.`,
      config: {
        systemInstruction: "You are a professional career consultant at 'Placement Leadership' recruitment agency.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I couldn't generate career advice at the moment. Please try again later.";
  }
};

export const generateJobSummary = async (jobTitle: string, company: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a compelling 2-sentence marketing summary for a ${jobTitle} position at ${company}.`,
      config: {
        systemInstruction: "You are a recruitment marketing expert.",
      },
    });
    return response.text;
  } catch (error) {
    return "Join our leading team for an exceptional career opportunity.";
  }
};
