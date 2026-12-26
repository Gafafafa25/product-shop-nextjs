"use client"

import {CartItem, useCart} from "@/app/components/CartProvider";
import Link from "next/link";
import Image from "next/image";
import {FormEvent, useState} from "react";
import {useRouter} from "next/navigation";

const emptyForm = {
    email: "",
    items: [] as CartItem[],
    totalPrice: 0
}


export default function CartPage() {
    const {items, addToCart, removeCart, clearCart} = useCart()
    const baseUrl = "/uploadsDir/"

    const [totalPrice, setTotalPrice] = useState(items.reduce((total, item) =>
        total + (item.product.price * item.quantity), 0)
    )
    const [form, setForm] = useState(emptyForm)
    const [isConfirmOpen, setIsConfirmOpen] = useState(false)
    const [message, setMessage] = useState("")

    const confirmClear = () => {
        clearCart()
        setIsConfirmOpen(false)
    }

    const buildTable = (items: CartItem[]) => {
        const rows = [["Product", "Quantity", "Price"]]

        for (const {product, quantity} of items) {
            const price = Number(product.price)
            const sum = quantity * price
            rows.push([
                product.name,
                String(quantity),
                sum +  " ₽"
            ])
        }
        rows.push(["<b>Total</b>", "", `<b>${totalPrice}</b>`])
        return rows
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const response = await fetch("/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email: form.email, total: totalPrice, items: items})
        })
        const data = await response.json()

        if (!data.ok) {
            setMessage("Order error")
            return
        }

        const tableToMail = buildTable(items)

        const response2 = await fetch("https://api.formtomail.ru/send", {
            method: "POST",
            headers: {
                "Authorization": "Bearer rrMgMrJx9eS53QE6",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "New order",
                body: {
                    "Cart": tableToMail,
                    "Message": `<p><strong>This message was generated automatically. For inquiries, please contact us by phone:
                        <em>+7 (999) 000-00-00.</em>
                        Best regards,
                        AH Brand</strong></p>`
                }
            })
        })

        const data2 = await response2.json()

        setForm(emptyForm)
        setTotalPrice(0)
        clearCart()
    }


    if (items.length === 0) {
        return (
            <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">Your cart is empty</h1>
                <Link href="/" className="mt-4 inline-block rounded-md bg-black px-4 py-2 text-white">
                    Continue shopping
                </Link>
            </main>
        )
    }

    return (
        <main>
            <div className="mx-auto max-w-2xl p-8 space-y-2">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">Cart</h1>
                <div className="flex justify-start mb-6">
                    <button type="button"
                            onClick={() => setIsConfirmOpen(true)}
                            className="rounded-md border px-4 py-2 hover:bg-red-50 hover:border-red-400">Clear cart
                    </button>
                </div>
                <ul className="divide-y">
                    {items.map((item) => (
                        <li key={item.product.id} className="flex items-center justify-between py-4">
                            <div>
                                <p>{item.product.name}</p>
                                <div className="aspect-[4/4] overflow-hidden">
                                    <Image
                                        src={baseUrl + item.product.image[0]}
                                        alt={item.product.name}
                                        width={200}
                                        height={200}
                                        className="w-full h-full object-cover"/>
                                </div>
                                {/*<p>{item.product.price}</p>*/}
                            </div>

                            <div className="flex items-center gap-3">
                                <button onClick={
                                    () => {
                                        removeCart(item.product.id)
                                        setTotalPrice(prev => prev - item.product.price)
                                        // setItems(prev => ({ ...prev, count: prev.count - 1 })) //how?
                                    }}
                                        className="text-red-600"
                                >Remove
                                </button>
                            </div>

                            <span className="text-lg font-bold">Price: {item.product.price * item.quantity}</span>
                            <span className="text-lg font-bold">Quantity: {item.quantity}</span>


                        </li>
                    ))}
                </ul>
                <span className="text-lg font-bold">Total price: {totalPrice}</span>

                <form onSubmit={handleSubmit} className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Email:
                        <input
                            type="email"
                            value={form.email}
                            // autocomplete="email"
                            onChange={(e) => {
                                setForm({...form, email: e.target.value})
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none
                                           focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50
                                           disabled:cursor-not-allowed"
                            required/>
                    </label>
                    <button
                        type="submit"
                        className="w-full px-3 py-2 rounded-md border border-gray-300 bg-white text-gray-700
                                    hover:bg-gray-50 hover:border-gray-400
                                    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                    disabled:opacity-50 disabled:cursor-not-allowed">Place order
                    </button>
                </form>
            </div>

            {isConfirmOpen && (
                <div className="block fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl border border-gray-200">
                        <h3 className="text-4xl font-bold text-gray-900 mb-6">Clear cart?</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to remove all items from your cart? This action cannot be undone.
                        </p>
                        <button
                            type="button"
                            onClick={() => setIsConfirmOpen(false)}
                            className="rounded-md mr-1 border px-4 py-2 hover:bg-gray-50 hover:border-gray-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={confirmClear}
                            className="rounded-md border px-4 py-2 hover:bg-red-50 hover:border-red-400"
                        >
                            Clear
                        </button>
                    </div>
                </div>)}

        </main>
    )
}