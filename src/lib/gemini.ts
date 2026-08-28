import { GoogleGenAI } from "@google/genai";

export const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY || (process.env as any).API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your secrets.");
  }
  return new GoogleGenAI({ apiKey });
};

export const VEO_MODEL = "veo-3.1-fast-generate-preview";
export const TEXT_MODEL = "gemini-3-flash-preview";
