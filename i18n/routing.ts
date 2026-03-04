export const locales = ["es-mx", "pt-br", "en-us", "fr-fr"] as const;
export type AppLocale = typeof locales[number];

export const localeLabels: Record<AppLocale, {label: string; flag: string}> = {
  "es-mx": { label: "Español (MX)", flag: "🇲🇽" },
  "pt-br": { label: "Português (BR)", flag: "🇧🇷" },
  "en-us": { label: "English (US)", flag: "🇺🇸" },
  "fr-fr": { label: "Français (FR)", flag: "🇫🇷" }
};

export const defaultLocale: AppLocale = "es-mx";
