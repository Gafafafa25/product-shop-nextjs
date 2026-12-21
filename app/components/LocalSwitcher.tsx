"use client"

import {useRouter} from "next/navigation";
import {useLocale} from "next-intl";
import {ChangeEvent} from "react";
import {LOCALE_COOKIE, locales} from "@/i18n/config";

export default function LocalSwitcher() {
    const router = useRouter()
    const locale = useLocale()

    const onChange = (e: ChangeEvent<HTMLSelectElement>) => {
        document.cookie = `${LOCALE_COOKIE}=${e.target.value}; path=/; max-age=3153600`
        router.refresh()
    }


    return (
        <select value={locale} onChange={onChange}>
            {
                locales.map((locale) => (
                    <option key={locale} value={locale}>{locale}</option>
                ))
            }
        </select>
    )
}