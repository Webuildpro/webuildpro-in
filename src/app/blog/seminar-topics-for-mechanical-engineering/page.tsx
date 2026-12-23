import IndustrialArticle, { industrialMetadata } from '@/components/industrial/IndustrialArticle';
import { getIndustrialPage } from '@/lib/data/industrial-pages';

const a = getIndustrialPage('seminar-topics-for-mechanical-engineering');
export const metadata = industrialMetadata(a);

export default function Page() {
  return <IndustrialArticle a={a} />;
}
