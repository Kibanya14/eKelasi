'use client';

import { useState } from 'react';

export default function FinanceDashboard() {
  const [payments, setPayments] = useState([
    { id: 1, student: 'Banza Kalala', type: 'Frais Scolaires', amount: '50$', date: '2023-10-25', method: 'Cash', status: 'Validé' },
    { id: 2, student: 'Mbuyi Musuamba', type: 'Frais Scolaires', amount: '50$', date: '2023-10-24', method: 'M-Pesa', status: 'Validé' },
    { id: 3, student: 'Kabasele Tshimanga', type: 'Minerval', amount: '20$', date: '2023-10-24', method: 'Airtel Money', status: 'En attente' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Caisse Numérique</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
          + Encaisser un paiement
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-sm text-gray-500">Total Encaissé (Aujourd'hui)</p>
          <p className="text-2xl font-bold text-green-600">450 $</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-sm text-gray-500">Paiements Mobile Money</p>
          <p className="text-2xl font-bold text-blue-600">120 $</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-sm text-gray-500">Nombre de transactions</p>
          <p className="text-2xl font-bold text-gray-900">14</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <h3 className="font-bold text-gray-900">Transactions Récentes</h3>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Élève</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Type de Frais</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Montant</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Méthode</th>
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition">
                <td className="p-4 text-sm font-medium text-gray-900">{p.student}</td>
                <td className="p-4 text-sm text-gray-600">{p.type}</td>
                <td className="p-4 text-sm font-bold text-gray-900">{p.amount}</td>
                <td className="p-4 text-sm text-gray-500">{p.date}</td>
                <td className="p-4 text-sm">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                    p.method === 'Cash' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {p.method}
                  </span>
                </td>
                <td className="p-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                    p.status === 'Validé' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
                  }`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-4 bg-gray-50 text-center">
          <button className="text-blue-600 text-sm font-bold hover:underline">
            Voir le rapport complet
          </button>
        </div>
      </div>
    </div>
  );
}
