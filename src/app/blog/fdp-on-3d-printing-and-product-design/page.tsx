import IndustrialArticle, { industrialMetadata } from '@/components/industrial/IndustrialArticle';
import { getIndustrialPage } from '@/lib/data/industrial-pages';

const a = getIndustrialPage('fdp-on-3d-printing-and-product-design');
export const metadata = industrialMetadata(a);

export default function Page() {
  return <IndustrialArticle a={a} />;
}
