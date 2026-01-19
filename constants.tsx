
import { VoiceName, VoiceOption } from './types';

export const VOICES: VoiceOption[] = [
  { id: VoiceName.ZEPHYR, name: 'Zephyr', gender: 'Neutral', description: 'Clear and modern' },
  { id: VoiceName.KORE, name: 'Kore', gender: 'Female', description: 'Warm and friendly' },
  { id: VoiceName.PUCK, name: 'Puck', gender: 'Male', description: 'Energetic and bright' },
  { id: VoiceName.CHARON, name: 'Charon', gender: 'Male', description: 'Deep and authoritative' },
  { id: VoiceName.FENRIR, name: 'Fenrir', gender: 'Male', description: 'Gravelly and cinematic' }
];

export const DEFAULT_TEXT = "Welcome to VoxGen Studio. This application uses cutting-edge Gemini technology to transform your text into human-like audio.";
