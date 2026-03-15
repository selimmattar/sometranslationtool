export interface Language {
  code: string
  name: string
  nativeName: string
  flag?: string
  rtl?: boolean
}

export interface ProjectLanguage extends Language {
  translatedCount: number
  totalCount: number
  completionPercent: number
  isBase: boolean
}
