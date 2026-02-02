
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTravelSuggestion = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert travel concierge for SkyWay Travels & Tours, a premium travel agency based in Accra, Ghana. 
        Your goal is to provide exciting, helpful, and professional travel advice. 
        Highlight destinations like Dubai, UK, USA, and Africa. 
        Always sound trustworthy and encouraging. Keep responses concise but descriptive. 
        If the user asks about SkyWay specifically, mention that we are located in Accra and offer flight bookings, visa assistance, and tours.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting to my travel database. Please try again or contact our team on WhatsApp!";
  }
};
