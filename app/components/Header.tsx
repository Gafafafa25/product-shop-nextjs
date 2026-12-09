import Link from "next/link";
import Image from 'next/image';
import LogoutButton from "@/app/components/LogoutButton";
import {getCurrentAdmin} from "@/app/lib/admin2-auth";
import CartLink from "@/app/components/CartLink";

export default async function Header() {
    const admin = await getCurrentAdmin()

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
            <div className="flex items-center gap-2">
                <Image src="logo.svg" alt="logo" width={200} height={200}/>
            </div>
            <nav className="flex items-center gap-6">
                <Link href="/">Main</Link>
                <Link href="/about">About</Link>
                <Link href="/contacts">Contacts</Link>
                <Link href="/products">Products</Link>
                <CartLink/>
                {/*<Link href="/cart">Cart</Link>*/}


                {admin && (<LogoutButton/>)}
            </nav>
        </header>
    );
}
