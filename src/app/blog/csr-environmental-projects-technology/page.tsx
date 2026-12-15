import IndustrialArticle, { industrialMetadata } from '@/components/industrial/IndustrialArticle';
import { getIndustrialPage } from '@/lib/data/industrial-pages';

const a = getIndustrialPage('csr-environmental-projects-technology');
export const metadata = industrialMetadata(a);

export default function Page() {
  return <IndustrialArticle a={a} />;
}
