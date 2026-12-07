import GridPage from '../../components/pages/GridPage';
import storefront from '../../config/storefront.json';

export default function PrendasPage() {
  return <GridPage title={`Products | ${storefront.name}`} />;
}
