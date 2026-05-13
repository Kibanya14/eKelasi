export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-600">Admin Ecole</h2>
        </div>
        <nav className="mt-6 space-y-2 px-4">
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 bg-blue-50 text-blue-700">
            Tableau de bord
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 text-gray-600 hover:bg-gray-100">
            Élèves
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 text-gray-600 hover:bg-gray-100">
            Personnels
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 text-gray-600 hover:bg-gray-100">
            Finances
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b h-16 flex items-center justify-between px-8">
          <h3 className="text-lg font-medium">Bienvenue sur votre espace</h3>
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
