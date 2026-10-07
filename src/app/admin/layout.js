import { AdminProvider } from '@/components/admin/AdminProvider';
import { siteConfig } from '@/content/site.config';

export const metadata = {
  title: { default: `Painel — ${siteConfig.brandName}`, template: `%s · Painel — ${siteConfig.brandName}` },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <AdminProvider>{children}</AdminProvider>;
}
