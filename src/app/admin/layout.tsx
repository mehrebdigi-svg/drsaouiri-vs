import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Cabinet Dr. Saouri',
  robots: {
    index: false,
    follow: false,
  }
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white hidden md:flex flex-col">
        <div className="p-6 font-bold text-xl border-b border-blue-800">
          Dr. SAOURI Admin
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="/admin" className="block px-4 py-2 rounded bg-blue-800 text-white font-medium">Dashboard</a>
          <a href="/admin/appointments" className="block px-4 py-2 rounded hover:bg-blue-800 transition">Rendez-vous</a>
          <a href="/admin/patients" className="block px-4 py-2 rounded hover:bg-blue-800 transition">Patients</a>
          <a href="/" className="block px-4 py-2 rounded text-blue-300 hover:text-white transition mt-8 text-sm border border-blue-800">Retour au site</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
