import Link from "next/link";
import Image from 'next/image';
import LogoutButton from "@/app/components/LogoutButton";
import {getCurrentAdmin} from "@/app/lib/admin2-auth";
import CartLink from "@/app/components/CartLink";
import LocalSwitcher from "@/app/components/LocalSwitcher";
import {getTranslations} from "next-intl/server";

export default async function Header() {
    const admin = await getCurrentAdmin()

    const t = await getTranslations()

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm text-(--nav-color)">
            <div className="flex items-center gap-2">
                <Image src="logo.svg" alt="logo" width={200} height={200}/>
            </div>
            <nav className="flex items-center gap-6">
                <Link href="/">{t('nav.Main')}</Link>
                <Link href="/about">{t('nav.About')}</Link>
                <Link href="/contacts">{t('nav.Contacts')}</Link>
                <Link href="/products">{t('nav.Products')}</Link>
                <CartLink/>


                {admin && (<LogoutButton/>)}
            </nav>

            <LocalSwitcher/>
        </header>
    );
}
