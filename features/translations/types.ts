export type TranslationStatus = "missing" | "translated" | "reviewed" | "approved"

export interface TranslationKey {
  id: string
  key: string
  namespace: string
  description?: string
  tags?: string[]
}

export interface Translation {
  keyId: string
  language: string
  value: string
  status: TranslationStatus
}

export interface TranslationEntry extends TranslationKey {
  translations: Record<string, Translation>
}

export interface Language {
  code: string
  name: string
  flag?: string
}

export interface TranslationFilter {
  search: string
  namespace: string
  status: TranslationStatus | "all"
}
