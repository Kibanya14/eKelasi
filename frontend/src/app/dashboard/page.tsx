export default function DashboardPage() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-sm font-medium text-gray-500 uppercase">Élèves</p>
          <p className="text-3xl font-bold">1,245</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-sm font-medium text-gray-500 uppercase">Enseignants</p>
          <p className="text-3xl font-bold">48</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-sm font-medium text-gray-500 uppercase">Frais perçus</p>
          <p className="text-3xl font-bold">12,450$</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h4 className="text-lg font-semibold mb-4">Activités récentes</h4>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 py-3 border-b last:border-0">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <p className="text-sm text-gray-600">Inscription de Nouvel élève : Jean Mukendi</p>
              <span className="ml-auto text-xs text-gray-400">Il y a 5 min</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
