import { GoogleGenAI } from "@google/genai";
import config from "../config/config.js";

const ai = new GoogleGenAI({ apiKey: config.geminiApiKey });

const promptAI = async (prompt) => {
  const interaction = await ai.interactions.create({
    model: "gemini-3.7-flash",
    input: prompt,
  });
  return interaction.output_text;
};


export default promptAI;
