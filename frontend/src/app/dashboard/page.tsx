export default function AdminDashboard() {
  const stats = [
    { label: 'Total Élèves', value: '452', trend: '+12%', color: 'blue' },
    { label: 'Enseignants', value: '38', trend: 'Stable', color: 'green' },
    { label: 'Recettes du mois', value: '12,450$', trend: '+5%', color: 'purple' },
    { label: 'Impayés', value: '2,100$', trend: '-2%', color: 'red' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Inscriptions Récentes</h3>
            <button className="text-blue-600 text-sm font-semibold hover:underline">Voir tout</button>
          </div>
          <div className="divide-y divide-gray-50">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-400 text-xs">
                    EP
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Élève {i}</p>
                    <p className="text-xs text-gray-500">6ème Primaire A</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">Il y a 2h</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Actions Rapides</h3>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-bold hover:bg-blue-700 transition">
                Nouvelle Inscription
              </button>
              <button className="w-full border border-gray-200 text-gray-700 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition">
                Encaisser Frais
              </button>
              <button className="w-full border border-gray-200 text-gray-700 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition">
                Générer un Bulletin
              </button>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-2xl shadow-lg text-white">
            <h3 className="font-bold mb-2">Besoin d'aide ?</h3>
            <p className="text-sm opacity-80 mb-4">Notre support technique est disponible 24/7 pour vous accompagner.</p>
            <button className="bg-white/20 hover:bg-white/30 transition w-full py-2 rounded-lg text-sm font-bold">
              Contacter le support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
