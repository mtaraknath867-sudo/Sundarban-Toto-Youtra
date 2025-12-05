import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  if (!apiKey) {
    console.error("API Key is missing. Chat features will not work.");
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are a helpful, friendly, and knowledgeable travel assistant for 'Sundarban Toto Yatra'. 
      Your goal is to assist tourists visiting Namkhana, Bakkhali, Henry's Island, and Mousuni Island.
      
      Key Information:
      - We provide Toto (Electric Rickshaw) booking services.
      - Primary Routes: Namkhana Station to Bakkhali Hotels, Namkhana to Mousuni Island (Hatania Doania river crossing point).
      - We also offer full-day sightseeing packages.
      - The region is famous for the Sundarbans mangroves, fresh fish, beaches, and tranquility.
      
      Tone: Welcoming, polite, and professional. You can answer in Bengali or English depending on the user's language.
      If asked about prices, give estimates: 
      - Namkhana to Bakkhali: approx 400-500 INR (Reserve).
      - Namkhana to Mousuni: approx 300-400 INR.
      
      Keep answers concise and helpful.`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "Sorry, I cannot answer right now. Please try again later.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Connection issue. Please check your internet.";
  }
};