import StaticPage from '../../components/pages/StaticPage';
import storefront from '../../config/storefront.json';

export default function PrivacyPolicyPage() {
  return (
    <StaticPage title="Política de privacidad">
      <h1>Política de privacidad</h1>
      <p>El carrito de {storefront.name} se guarda en el almacenamiento local del navegador. El propietario debe revisar y completar esta política para reflejar los servicios y requisitos legales de su tienda.</p>
      <h2>Información que procesa el sitio</h2>
      <p>Al crear una factura Lightning, el servidor de la tienda consulta su nodo Phoenixd y recibe un identificador de pago para comprobar el estado de esa factura. No se envían credenciales del nodo al navegador.</p>
      <h2>Servicios externos</h2>
      <p>El nodo Phoenixd de ACINQ procesa la creación y consulta de facturas Lightning. El propietario debe describir cualquier otro proveedor que añada, así como sus datos, finalidades y plazos de conservación.</p>
      <h2>Almacenamiento local</h2>
      <p>Puedes borrar los artículos guardados limpiando el carrito o los datos del sitio en tu navegador.</p>
      <h2>Contacto</h2>
      <p>Para consultas sobre privacidad, escribe a <a href={`mailto:${storefront.contactEmail}`}>{storefront.contactEmail}</a>.</p>
    </StaticPage>
  );
}
