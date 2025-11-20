
import { GoogleGenAI } from "@google/genai";
import { TranscriptEntry } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

export async function summarizeTranscript(transcript: string): Promise<string> {
  const prompt = `
    You are an expert legal assistant for the Sindh Legal Advisory Call Center.
    Your task is to analyze the following call transcript and generate a concise, structured case narrative.
    The output should be in clean Markdown format.

    **Transcript:**
    ${transcript}

    **Instructions:**
    1.  **Issue:** Briefly state the caller's primary legal problem in one sentence.
    2.  **Facts:** List 3-5 key facts from the conversation as bullet points.
    3.  **Parties Involved:** Identify the caller and any other relevant individuals or entities.
    4.  **Advice Given:** Summarize the advice provided by the agent. If no advice was given, state that.
    5.  **Next Steps:** Recommend the next course of action for the agent or caller.

    Generate the case narrative based on these instructions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating summary with Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}

export async function translateTranscript(transcript: TranscriptEntry[]): Promise<string> {
  const conversation = transcript.map(entry => `${entry.speaker}: ${entry.text}`).join('\n');
  
  const prompt = `
    Translate the following conversation from Urdu to English.
    Maintain the original speaker labels (Agent:, Caller:).
    Do not add any extra formatting, commentary, or introduction.
    Just provide the translated conversation.

    **Conversation:**
    ${conversation}

    **Translated Conversation:**
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error translating transcript with Gemini API:", error);
    throw new Error("Failed to communicate with the AI model for translation.");
  }
}
