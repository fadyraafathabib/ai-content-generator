export type ContentType = 'article' | 'ad' | 'product';
export type Language = 'en' | 'ar' | 'es' | 'fr';

export interface HistoryItem {
  id: number;
  topic: string;
  contentType: ContentType;
  language: Language;
  content: string;
  timestamp: string;
}

export interface MockResponseMap {
  [key: string]: string;
}

export interface LanguageContentMap {
  article: MockResponseMap;
  ad: MockResponseMap;
  product: MockResponseMap;
}

export interface FullMockResponse {
  en: LanguageContentMap;
  ar: LanguageContentMap;
  es: LanguageContentMap;
  fr: LanguageContentMap;
}