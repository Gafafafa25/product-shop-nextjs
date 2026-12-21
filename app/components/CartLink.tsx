"use client"

import Link from "next/link";
import {useCart} from "@/app/components/CartProvider";
import {useTranslations} from "next-intl";

export default function CartLink() {
    const {items} = useCart()
    const count = items.reduce((total, current) => total + current.quantity, 0)

    const t = useTranslations('nav')

    return (
        <Link href="/cart">{t('To cart')}: {count}</Link>
    )
}