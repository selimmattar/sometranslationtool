import { Language, TranslationEntry, TranslationFilter } from "../types"

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "pt", name: "Portuguese", flag: "🇧🇷" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
]

const mockEntries: TranslationEntry[] = [
  {
    id: "key_1",
    key: "login.title",
    namespace: "auth",
    description: "Login page title",
    translations: {
      en: { keyId: "key_1", language: "en", value: "Welcome back", status: "approved" },
      de: { keyId: "key_1", language: "de", value: "Willkommen zurück", status: "reviewed" },
      fr: { keyId: "key_1", language: "fr", value: "Bon retour", status: "translated" },
    },
  },
  {
    id: "key_2",
    key: "login.button",
    namespace: "auth",
    description: "Login submit button",
    translations: {
      en: { keyId: "key_2", language: "en", value: "Sign in", status: "approved" },
      de: { keyId: "key_2", language: "de", value: "Anmelden", status: "approved" },
      fr: { keyId: "key_2", language: "fr", value: "Se connecter", status: "reviewed" },
    },
  },
  {
    id: "key_3",
    key: "login.forgot_password",
    namespace: "auth",
    translations: {
      en: { keyId: "key_3", language: "en", value: "Forgot your password?", status: "approved" },
      de: { keyId: "key_3", language: "de", value: "", status: "missing" },
      fr: { keyId: "key_3", language: "fr", value: "Mot de passe oublié ?", status: "translated" },
    },
  },
  {
    id: "key_4",
    key: "dashboard.header.title",
    namespace: "dashboard",
    translations: {
      en: { keyId: "key_4", language: "en", value: "Dashboard", status: "approved" },
      de: { keyId: "key_4", language: "de", value: "Dashboard", status: "approved" },
      fr: { keyId: "key_4", language: "fr", value: "Tableau de bord", status: "reviewed" },
    },
  },
  {
    id: "key_5",
    key: "dashboard.sidebar.logout",
    namespace: "dashboard",
    translations: {
      en: { keyId: "key_5", language: "en", value: "Log out", status: "approved" },
      de: { keyId: "key_5", language: "de", value: "Abmelden", status: "reviewed" },
      fr: { keyId: "key_5", language: "fr", value: "", status: "missing" },
    },
  },
  {
    id: "key_6",
    key: "common.save",
    namespace: "common",
    translations: {
      en: { keyId: "key_6", language: "en", value: "Save", status: "approved" },
      de: { keyId: "key_6", language: "de", value: "Speichern", status: "approved" },
      fr: { keyId: "key_6", language: "fr", value: "Enregistrer", status: "approved" },
    },
  },
  {
    id: "key_7",
    key: "common.cancel",
    namespace: "common",
    translations: {
      en: { keyId: "key_7", language: "en", value: "Cancel", status: "approved" },
      de: { keyId: "key_7", language: "de", value: "Abbrechen", status: "approved" },
      fr: { keyId: "key_7", language: "fr", value: "Annuler", status: "approved" },
    },
  },
  {
    id: "key_8",
    key: "common.welcome_user",
    namespace: "common",
    description: "Greeting with interpolation",
    translations: {
      en: { keyId: "key_8", language: "en", value: "Hello {{name}}", status: "approved" },
      de: { keyId: "key_8", language: "de", value: "Hallo {{name}}", status: "reviewed" },
      fr: { keyId: "key_8", language: "fr", value: "", status: "missing" },
    },
  },
  {
    id: "key_9",
    key: "settings.profile.title",
    namespace: "settings",
    translations: {
      en: { keyId: "key_9", language: "en", value: "Profile Settings", status: "approved" },
      de: { keyId: "key_9", language: "de", value: "", status: "missing" },
      fr: { keyId: "key_9", language: "fr", value: "Paramètres du profil", status: "translated" },
    },
  },
  {
    id: "key_10",
    key: "settings.notifications.email",
    namespace: "settings",
    translations: {
      en: { keyId: "key_10", language: "en", value: "Email notifications", status: "approved" },
      de: { keyId: "key_10", language: "de", value: "E-Mail-Benachrichtigungen", status: "approved" },
      fr: { keyId: "key_10", language: "fr", value: "", status: "missing" },
    },
  },
]

export const translationService = {
  async list(_projectId: string, filter?: Partial<TranslationFilter>): Promise<TranslationEntry[]> {
    await delay(250)
    let entries = [...mockEntries]

    if (filter?.search) {
      const q = filter.search.toLowerCase()
      entries = entries.filter((e) => e.key.toLowerCase().includes(q))
    }
    if (filter?.namespace && filter.namespace !== "all") {
      entries = entries.filter((e) => e.namespace === filter.namespace)
    }
    if (filter?.status && filter.status !== "all") {
      entries = entries.filter((e) =>
        Object.values(e.translations).some((t) => t.status === filter.status)
      )
    }

    return entries
  },

  async updateTranslation(
    keyId: string,
    language: string,
    value: string
  ): Promise<void> {
    await delay(150)
    const entry = mockEntries.find((e) => e.id === keyId)
    if (entry) {
      entry.translations[language] = {
        keyId,
        language,
        value,
        status: value ? "translated" : "missing",
      }
    }
  },

  getNamespaces(): string[] {
    const ns = new Set(mockEntries.map((e) => e.namespace))
    return Array.from(ns).sort()
  },
}

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms))
}
