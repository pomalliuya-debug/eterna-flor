import { redirect } from 'next/navigation';
import LoginForm from '@/components/admin/LoginForm';
import { getSession } from '@/lib/auth';
import { getDb } from '@/lib/db';

export default async function LoginPage() {
  getDb(); // asegura que exista el administrador inicial
  if (await getSession()) redirect('/admin');
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pastel to-crema p-4">
      <LoginForm />
    </div>
  );
}
