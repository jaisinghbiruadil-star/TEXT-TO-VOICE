
export enum Language {
  ENGLISH = 'en-US',
  HINDI = 'hi-IN'
}

export enum VoiceName {
  ZEPHYR = 'Zephyr',
  KORE = 'Kore',
  PUCK = 'Puck',
  CHARON = 'Charon',
  FENRIR = 'Fenrir'
}

export interface VoiceOption {
  id: VoiceName;
  name: string;
  gender: 'Male' | 'Female' | 'Neutral';
  description: string;
}

export interface AudioSettings {
  language: Language;
  voice: VoiceName;
  rate: number;
  pitch: number;
}
