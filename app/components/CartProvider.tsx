"use client"

import {Product} from "@/app/types/product";
import {createContext, useContext, useEffect, useState} from "react";

export type CartItem = {
    product: Product;
    quantity: number;
}

type CartContextType = {
    items: CartItem[];
    addToCart: (product: Product) => void;
    removeCart: (productId: string) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({children}: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])

    function addToCart(product: Product) {
        setItems((prev) => {
            const existing = prev.find((item) => item.product.id === product.id)
            if (existing) {
                return prev.map((item) => item.product.id === product.id
                    ? {...item, quantity: item.quantity + 1}
                    : item)
            }
            return [...prev, {product, quantity: 1}]
        })
    }

    function removeCart(productId: string) {
        setItems((prev) => prev.filter((item) => item.product.id !== productId))
    }

    function clearCart() {
        setItems([])
    }

    return (
        <CartContext.Provider value={{items, addToCart, removeCart, clearCart}}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('please use useCart() inner CartProvider');
    }
    return context
}