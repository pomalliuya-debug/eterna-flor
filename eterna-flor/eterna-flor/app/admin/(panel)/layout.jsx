import { redirect } from 'next/navigation';
import AdminNav from '@/components/admin/AdminNav';
import { getSession } from '@/lib/auth';

export default async function PanelLayout({ children }) {
  const s = await getSession();
  if (!s) redirect('/admin/login');
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <AdminNav email={s.email} />
      <div className="mt-6">{children}</div>
    </div>
  );
}
