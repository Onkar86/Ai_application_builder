export interface HistoryItem {
  id: number;
  prompt: string;
  code: string;
  imageUrl: string;
}

// FIX: Added the missing ApiConfig interface required by aiService.ts and ApiSetup.tsx.
export interface ApiConfig {
  url: string;
  key: string;
}
