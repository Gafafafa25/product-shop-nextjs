export const locales = ['en', 'ru']
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

export const LOCALE_COOKIE = 'NEXT_LOCALE'