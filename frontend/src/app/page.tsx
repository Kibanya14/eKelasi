import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Esperdigital</h1>
        <div className="space-x-4">
          <Link href="/login" className="text-gray-600 hover:text-blue-600">Connexion</Link>
          <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Enregistrer une école
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-20 px-4 text-center">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
          La plateforme SaaS de gestion scolaire n°1 en RDC
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Gérez votre établissement scolaire avec une solution moderne, sécurisée et intelligente.
          De la maternelle à l'université, Esperdigital vous accompagne.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold">
            Commencer maintenant
          </button>
          <button className="border border-gray-300 px-8 py-3 rounded-lg text-lg font-semibold">
            Voir la démo
          </button>
        </div>
      </main>
    </div>
  );
}
