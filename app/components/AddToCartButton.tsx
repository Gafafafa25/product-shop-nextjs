"use client"

import {useCart} from "@/app/components/CartProvider";
import {Product} from "@/app/types/product";

export default function AddToCartButton({product}: { product: Product }) {
    const {addToCart} = useCart()

    return (
        <button onClick={() => addToCart(product)}
                className={`w-full py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200
                bg-black text-white hover:bg-gray-700 hover:shadow-md`}
        >Add to cart</button>
    )
}