
import { GoogleGenAI, Modality } from "@google/genai";
import { AudioSettings } from "../types";
import { decode, decodeAudioData } from "../utils/audioUtils";

export async function generateTTS(text: string, settings: AudioSettings): Promise<AudioBuffer> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Construct stylistic instructions for the model based on settings
  const rateDesc = settings.rate < 1 ? "slowly" : settings.rate > 1.2 ? "quickly" : "at a natural pace";
  const pitchDesc = settings.pitch < 0.9 ? "with a deep voice" : settings.pitch > 1.1 ? "with a high-pitched voice" : "with a natural pitch";
  const langPrompt = settings.language === 'hi-IN' ? "Translate and speak this in Hindi:" : "";

  const fullPrompt = `${langPrompt} Please speak the following text ${rateDesc} and ${pitchDesc}: ${text}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: fullPrompt }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: settings.voice },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (!base64Audio) {
    throw new Error("Failed to generate audio data from Gemini API.");
  }

  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const rawData = decode(base64Audio);
  return await decodeAudioData(rawData, audioContext, 24000, 1);
}
