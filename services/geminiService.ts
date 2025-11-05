
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatMessage } from '../types';

let chat: Chat | null = null;

const initializeChat = (): Chat => {
    if (chat) {
        return chat;
    }

    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a friendly and helpful AI assistant for a college student building their personal retro-themed website. You can help them generate ideas for their portfolio sections like "About Me", "Projects", or suggest creative content. Keep your responses concise and encouraging.',
        },
    });

    return chat;
};


export const sendMessageToGemini = async (message: string): Promise<string> => {
    try {
        const chatInstance = initializeChat();
        const response = await chatInstance.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
};
