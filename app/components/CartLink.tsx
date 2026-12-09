"use client"

import Link from "next/link";
import {useCart} from "@/app/components/CartProvider";

export default function CartLink() {
    const {items} = useCart()
    const count = items.reduce((total, current) => total + current.quantity, 0)

    return (
        <Link href="/cart">To cart: {count}</Link>
    )
}