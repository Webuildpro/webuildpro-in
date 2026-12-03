import IndustrialArticle, { industrialMetadata } from '@/components/industrial/IndustrialArticle';
import { getIndustrialPage } from '@/lib/data/industrial-pages';

const a = getIndustrialPage('iot-lab-setup-centre-of-excellence');
export const metadata = industrialMetadata(a);

export default function Page() {
  return <IndustrialArticle a={a} />;
}
