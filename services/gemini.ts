import { GoogleGenAI, ChatSession, Content } from "@google/genai";
import { SYSTEM_PROMPT } from '../constants';
import { Message, MissionTemplate, MissionReview } from '../types';

let chatSession: ChatSession | null = null;
let ai: GoogleGenAI | null = null;

// Helper to extract JSON from code blocks
const extractJson = (text: string): MissionTemplate | MissionReview | null => {
  const jsonRegex = /```json\n([\s\S]*?)\n```/;
  const match = text.match(jsonRegex);
  if (match && match[1]) {
    try {
      return JSON.parse(match[1]);
    } catch (e) {
      console.error("Failed to parse JSON from AI response", e);
      return null;
    }
  }
  return null;
};

export const initializeChat = async (): Promise<void> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing");
    return;
  }
  
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Create a fresh session with system instructions
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (
  userMessage: string, 
  history: Message[]
): Promise<{ text: string; structuredData: MissionTemplate | MissionReview | null }> => {
  if (!chatSession) {
    await initializeChat();
  }

  if (!chatSession) throw new Error("Failed to initialize AI");

  try {
    const result = await chatSession.sendMessage({
        message: userMessage
    });
    
    const text = result.text || "";
    const structuredData = extractJson(text);

    return { text, structuredData };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "Connection error. Please try again.", structuredData: null };
  }
};
