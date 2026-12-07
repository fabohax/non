// components/pages/About.js
import Head from 'next/head';
import Header from '../header';
import Footer from '../footer';
import storefront from '../../config/storefront.json';

export default function About() {
  const title = `About ${storefront.name}`;

  return (
    <div className="container">
      <Head>
        <title>{title}</title>
      </Head>
      <Header />
      <main className="st">
        <h2>{title}</h2>
        <p>{storefront.description}</p>
        <p>{storefront.tagline}</p>
      </main>
      <Footer />
    </div>
  );
}
