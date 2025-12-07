import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_DATA } from '../constants';

// Initialize the API client
// Note: In a real production app, ensure the key is protected or proxied.
// For this demo, we assume process.env.API_KEY is available or the user will need to configure it.
// Since the environment variable might not be set in this specific preview runtime, 
// we will rely on the user having a valid key or handle errors gracefully.

const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are an AI Assistant living on the portfolio website of ${PORTFOLIO_DATA.name}.
Your goal is to answer questions about ${PORTFOLIO_DATA.name}'s professional background, skills, and projects based on the provided context.

Context Data:
${JSON.stringify(PORTFOLIO_DATA)}

Rules:
1. Be friendly, professional, and concise.
2. Only answer questions related to the portfolio owner's professional life.
3. If asked about something not in the context (like "what is the capital of France"), politely decline and steer the conversation back to ${PORTFOLIO_DATA.name}.
4. Keep answers short (under 3 sentences) unless asked for details.
5. Emphasize his strengths in Full Stack Development.
`;

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, my API key is missing. Please configure the API_KEY environment variable to chat with me.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "I'm sorry, I didn't catch that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Currently experiencing high traffic. Please try again later.";
  }
};