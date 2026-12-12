export const metadata = { title: 'Panel de administración', robots: { index: false, follow: false } };

export default function AdminRoot({ children }) {
  return <div className="min-h-screen bg-crema">{children}</div>;
}
