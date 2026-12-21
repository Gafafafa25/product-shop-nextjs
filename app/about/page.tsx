import type {Metadata} from "next";
import {useTranslations} from "next-intl";

export const metadata: Metadata = {
    title: "About",
    description: "About page",
};


export default function AboutPage() {
    const t = useTranslations('about')

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{t('Title')}</h1>
            <p className="text-lg text-gray-700 leading-relaxed text-justify">{t('Text')}</p>
        </div>
    );
}
