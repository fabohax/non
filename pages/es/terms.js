import StaticPage from '../../components/pages/StaticPage';
import storefront from '../../config/storefront.json';

export default function TermsOfServicePage() {
  return (
    <StaticPage title="Términos de servicio">
      <h1>Términos de servicio</h1>
      <p>Al acceder a esta tienda aceptas las condiciones que publica {storefront.name}. El propietario debe completar y revisar estos términos de acuerdo con su operación y legislación antes de aceptar compras.</p>
      <h2>1. Propiedad intelectual</h2>
      <p>El contenido, diseño y funcionalidades del sitio están protegidos por las normas aplicables de propiedad intelectual.</p>
      <h2>2. Uso del sitio</h2>
      <p>Usa la tienda conforme a la ley y a las condiciones publicadas por el propietario. Los productos, precios y disponibilidad pueden cambiar.</p>
      <h2>3. Disponibilidad</h2>
      <p>El propietario debe describir aquí la disponibilidad, despacho, cancelaciones y atención al cliente aplicables a sus productos.</p>
      <h2>4. Limitación</h2>
      <p>El propietario debe revisar las limitaciones y garantías aplicables antes de publicar esta tienda.</p>
      <h2>5. Legislación aplicable</h2>
      <p>El propietario debe indicar la jurisdicción y mecanismos de resolución de disputas que correspondan.</p>
      <h2>6. Cambios</h2>
      <p>Estos términos pueden actualizarse. La versión publicada en esta página será la vigente para el uso del sitio.</p>
      <h2>7. Contacto</h2>
      <p>Para consultas, escribe a <a href={`mailto:${storefront.contactEmail}`}>{storefront.contactEmail}</a>.</p>
    </StaticPage>
  );
}
