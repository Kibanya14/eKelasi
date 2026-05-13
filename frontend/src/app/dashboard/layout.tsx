'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const sidebarItems = [
    { name: 'Vue d\'ensemble', href: '/dashboard', icon: '📊' },
    { name: 'Élèves', href: '/dashboard/students', icon: '👥' },
    { name: 'Enseignants', href: '/dashboard/teachers', icon: '👨‍🏫' },
    { name: 'Caisse Numérique', href: '/dashboard/finance', icon: '💰' },
    { name: 'Bulletins', href: '/dashboard/results', icon: '📝' },
    { name: 'Paramètres', href: '/dashboard/settings', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-blue-600">EsperKelasi</h1>
          <p className="text-xs text-gray-400 mt-1">Tableau de bord École</p>
        </div>
        <nav className="flex-grow p-4 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 p-3 rounded-lg transition ${
                  isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t">
          <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
              A
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-gray-900 truncate">Admin École</p>
              <button className="text-xs text-red-500 hover:underline">Déconnexion</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-gray-800">
            {sidebarItems.find(i => i.href === pathname)?.name || 'Tableau de bord'}
          </h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">3</span>
              <span className="text-2xl cursor-pointer">🔔</span>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <span className="text-sm font-medium text-gray-600">Année: 2023-2024</span>
          </div>
        </header>

        {/* Page Area */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
