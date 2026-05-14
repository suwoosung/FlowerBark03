// types/translate.ts

export type SupportedLang = "ko" | "jp";

export interface TranslationRequest {
  text: string;
  targetLang: SupportedLang;
}

export interface TranslationResponse {
  result: string;
  error?: string;
}