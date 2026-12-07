import StaticPage from '../../components/pages/StaticPage';
import storefront from '../../config/storefront.json';

export default function FAQPage() {
  return (
    <StaticPage title="Preguntas frecuentes">
      <h1>Preguntas frecuentes</h1>
      <h2>¿Cómo hago un pedido?</h2>
      <p>Explora el catálogo, revisa las opciones de un producto y añádelo al carrito.</p>
      <h2>¿Cómo funciona el pago?</h2>
      <p>El checkout genera una factura Lightning a través del nodo Phoenixd configurado por la tienda y consulta su estado.</p>
      <h2>¿Dónde puedo ver la información de una prenda?</h2>
      <p>Abre su ficha para consultar descripción, precio, tallas y colores disponibles.</p>
      <h2>¿Cómo contacto con la tienda?</h2>
      <p>Escríbenos a <a href={`mailto:${storefront.contactEmail}`}>{storefront.contactEmail}</a>.</p>
    </StaticPage>
  );
}
