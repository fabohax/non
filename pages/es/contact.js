import StaticPage from '../../components/pages/StaticPage';
import Link from 'next/link';
import storefront from '../../config/storefront.json';

export default function ContactPage() {
  return (
    <StaticPage title="Contacto">
      <h1>Contacto</h1>
      <p>Para consultas sobre {storefront.name}, escríbenos a <Link href={`mailto:${storefront.contactEmail}`}>{storefront.contactEmail}</Link>.</p>
    </StaticPage>
  );
}
