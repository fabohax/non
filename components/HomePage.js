import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import data from '../db/data.json';
import storefront from '../config/storefront.json';
import Header from './header';
import Footer from './footer';
import Iconsax from './Iconsax';

export default function HomePage() {
  return (
    <div className="container non20-store">
      <Head>
        <title>{storefront.name} — {storefront.templateName}</title>
        <meta name="description" content={storefront.description} />
      </Head>
      <Header />
      <main>
        <section className="non20-hero" aria-labelledby="hero-title">
          <video className="hero-video" autoPlay muted loop playsInline poster={storefront.heroImage} aria-hidden="true">
            <source src={storefront.heroVideo} type="video/mp4" />
          </video>
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">{storefront.heroEyebrow}</p>
            <h1 id="hero-title" className="hero-wordmark">{storefront.name}</h1>
            <p className="hero-submark">{storefront.templateName.toUpperCase()}</p>
            <h2>{storefront.heroHeadline}</h2>
            <p className="hero-manifest">{storefront.heroCopy}</p>
            <a className="hero-cta" href="#productos">EXPLORE THE STORE <Iconsax name="arrow" /></a>
          </div>
          <aside className="hero-universe">
            <span className="universe-symbol"><Iconsax name="sparkle" size={24} /></span>
            <strong>YOUR BRAND<br />/ YOUR RULES</strong>
            <i />
            <span>CUSTOM<br />PRODUCTS<br />YOUR<br />ASSETS</span>
          </aside>
          <span className="hero-index">01 <i /> 03</span>
          <div className="hero-bottomline"><span>{storefront.tagline.toUpperCase()}</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <nav className="department-grid" aria-label="Explorar categorías">
          {storefront.categories.map((item, index) => (
            <a className="department-tile" href={item.href} key={item.title}>
              <Image src={item.image} alt="" width={500} height={300} />
              <span className="department-code">{String(index + 1).padStart(2, '0')} / {storefront.name}</span>
              <strong>{item.title}</strong><span className="department-arrow"><Iconsax name="arrow" /></span>
            </a>
          ))}
        </nav>

        <section className="collection" id="productos">
          <div className="collection-heading">
            <div><p className="eyebrow">01 — STORE CATALOG</p><h2>{storefront.productsHeading}</h2></div>
            <Link href="/es#productos" className="view-all">VER TODOS <Iconsax name="arrow" /></Link>
          </div>
          <div className="grid visible non20-grid">
            {data.data.slice(0, 5).map((product, index) => (
              <Link key={product.id} href={`/${product.id}`} className="product-item">
                <div className="product-image">
                  <Image width={600} height={600} src={product.image} alt={product.title} />
                  <span className="product-number">N° {String(index + 1).padStart(2, '0')}</span>
                  <span className="product-open"><Iconsax name="external" /></span>
                  <span className="product-favorite" aria-hidden="true"><Iconsax name="heart" size={22} /></span>
                </div>
                <div className="product-caption"><span>{product.title}</span><span>{product.currency} {product.price.toFixed(2)}</span></div>
              </Link>
            ))}
          </div>
        </section>

        <section className="universe-band" id="colecciones">
          <div><p className="eyebrow">MADE FOR YOUR NEXT DROP</p><h2>YOUR STORE <Iconsax name="chevrons" /> YOUR STORY</h2></div>
          <p>Bring your own products, images and voice. Start with the sample catalog, then make it yours.</p>
          <a href="#productos">BROWSE PRODUCTS <Iconsax name="arrow" /></a>
        </section>

        <section className="manifest-band" id="manifiesto">
          <p className="eyebrow">[ BUILT FOR INDEPENDENT SELLERS ]</p>
          <p>A home for the things you make, collect and believe in.<br />Put your own work in front of the people who want it.</p>
          <span>{storefront.tagline.toUpperCase()}</span>
        </section>
        <section className="configurator-promo" id="configurator">
          <p className="eyebrow">LIGHTNING / SIMPLE CHECKOUT</p>
          <h2>ADD YOUR<br />OWN ASSETS.</h2>
          <p>Swap the sample catalog and media for your own products. Accept Lightning through your Phoenix server.</p>
          <span className="coming-soon">EDIT config/storefront.json + db/data.json</span>
        </section>
      </main>
      <Footer />
    </div>
  );
}
