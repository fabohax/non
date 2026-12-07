import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import storefront from '../config/storefront.json';
import Iconsax from './Iconsax';

const Header = () => (
  <header className="header">
    <Link href="/es" className="brand-mark" aria-label={`${storefront.name} home`}>
      <Image src={storefront.logo} width={180} height={60} alt={storefront.name} priority />
    </Link>
    <nav className="header-actions" aria-label="Navegación principal">
      <Link href="/es#productos">Store</Link>
      <Link href="/es#colecciones">About</Link>
      <Link href="/es#productos">Products</Link>
      <Link href="/es/cart">Checkout</Link>
    </nav>
    <div className="header-tools">
      <Link href="/es#productos" aria-label="Buscar productos" className="header-search"><Iconsax name="search" /></Link>
      <Link href="/es/about" aria-label="About this store" className="header-account"><Iconsax name="user" /></Link>
      <Link href="/es/cart" aria-label="Carrito" className="header-cart"><Iconsax name="bag" /></Link>
    </div>
  </header>
);

export default Header;
