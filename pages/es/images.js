import GridPage from '../../components/pages/GridPage';
import storefront from '../../config/storefront.json';

export default function ArchivoVisualPage() {
  return <GridPage title={`Gallery | ${storefront.name}`} />;
}
