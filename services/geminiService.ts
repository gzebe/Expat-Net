import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";

// Initialize the client once
// process.env.API_KEY is guaranteed to be available by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelId = 'gemini-2.5-flash';

// Interface for local chat session management
let chatSession: ChatSession | null = null;

export const getChatSession = async (): Promise<ChatSession> => {
  if (!chatSession) {
    chatSession = await ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: `You are "ExpatGuide", a helpful and empathetic AI assistant embedded in a social network for expats. 
        Your goal is to help users navigate life abroad, understanding cultural nuances, visa issues, language barriers, and local recommendations.
        Keep answers concise, friendly, and practical. Use emojis sparingly but effectively.`,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGuide = async (message: string): Promise<string> => {
  try {
    const session = await getChatSession();
    const result = await session.sendMessage({ message });
    return result.text || "I'm having trouble connecting to the expat network right now.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I encountered an error while processing your request. Please try again.";
  }
};

export const translatePost = async (text: string, targetLang: string = "English"): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Translate the following text to ${targetLang}. Only return the translated text, nothing else. preserve the tone. Text: "${text}"`,
    });
    return response.text || text;
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    return text; // Fallback to original
  }
};

export const generateLocalTips = async (location: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Give me 3 unconventional, "local-only" tips for an expat living in ${location}. Keep it bulleted and short.`,
    });
    return response.text || "Could not load local tips.";
  } catch (error) {
    return "Tips currently unavailable.";
  }
};