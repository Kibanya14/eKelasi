import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">EsperKelasi</span>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <Link href="#features" className="text-gray-600 hover:text-blue-600 transition">Fonctionnalités</Link>
              <Link href="#pricing" className="text-gray-600 hover:text-blue-600 transition">Tarification</Link>
              <Link href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</Link>
              <Link href="/login" className="text-gray-600 hover:text-blue-600 font-medium">Connexion</Link>
              <Link href="/register" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                Inscrire mon école
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
              Digitalisez votre école avec <span className="text-blue-600">EsperKelasi</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Le plus grand écosystème numérique éducatif de la RDC. Une solution complète pour la gestion académique, administrative et financière de votre établissement.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/register" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition shadow-xl shadow-blue-200">
                Démarrer l'essai gratuit
              </Link>
              <button className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition">
                Voir la démonstration
              </button>
            </div>
            <div className="mt-16 flex justify-center items-center space-x-8 opacity-50 grayscale">
              {/* Logos of partners or regions could go here */}
              <span className="font-semibold text-lg">Kinshasa</span>
              <span className="font-semibold text-lg">Lubumbashi</span>
              <span className="font-semibold text-lg">Goma</span>
              <span className="font-semibold text-lg">Matadi</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Une gestion complète à 360°</h2>
            <p className="text-gray-600">Tout ce dont vous avez besoin pour piloter votre établissement.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Gestion Académique", desc: "Inscriptions, horaires, bulletins numériques et suivi pédagogique en temps réel." },
              { title: "Finance & Caisse", desc: "Numérisation complète de la caisse, paiements mobiles (M-Pesa, Airtel Money) et rapports financiers." },
              { title: "Espace Parents/Élèves", desc: "Accès personnalisé pour suivre les résultats, les présences et les paiements depuis n'importe où." },
              { title: "Bibliothèque & Internat", desc: "Gestion des stocks de livres, des dortoirs et du transport scolaire intégrée." },
              { title: "Communication SMS/Email", desc: "Informez instantanément les parents des absences, notes ou événements importants." },
              { title: "Cartographie RDC", desc: "Localisation GPS de votre école et visibilité nationale sur notre portail public." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-blue-600 font-bold">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section Snippet */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-6">Offre Spéciale Lancement</h2>
              <p className="text-2xl mb-8 opacity-90 text-blue-50">1 an GRATUIT pour chaque nouvelle école</p>
              <p className="text-lg mb-10 max-w-2xl mx-auto opacity-80">
                Profitez de toutes les fonctionnalités sans frais la première année. Puis seulement 45$ / an pour maintenir votre abonnement.
              </p>
              <Link href="/register" className="bg-white text-blue-600 px-10 py-4 rounded-xl text-xl font-bold hover:bg-blue-50 transition shadow-2xl">
                Inscrire mon établissement
              </Link>
            </div>
            {/* Abstract Background element */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
