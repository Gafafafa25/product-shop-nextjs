import {cookies} from "next/headers";
import {defaultLocale, Locale, LOCALE_COOKIE, locales} from "@/i18n/config";
import {getRequestConfig} from "next-intl/server";

export default getRequestConfig(async () => {
    const cookieStore = await cookies()
    const fromCookie = cookieStore.get(LOCALE_COOKIE)?.value

    const locale: Locale = locales.includes(fromCookie as Locale) ? (fromCookie as Locale) : defaultLocale

    return {
        locale,
        messages: (await import (`../messages/${locale}.json`)).default
    }
})