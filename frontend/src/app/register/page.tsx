'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterSchool() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    school_name: '',
    sigle: '',
    school_type: 'Complexe Scolaire',
    province: 'Kinshasa',
    city: '',
    admin_name: '',
    admin_email: '',
    admin_password: '',
    admin_phone: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/register-school', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        alert('Inscription réussie ! Vous allez être redirigé vers votre espace.');
        router.push('/login');
      } else {
        alert(data.msg || 'Une erreur est survenue');
      }
    } catch (err) {
      alert('Erreur de connexion au serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Inscrire votre école
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Rejoignez le plus grand écosystème éducatif de la RDC
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-4 shadow sm:rounded-xl sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {step === 1 ? (
              <div className="space-y-4 transition-all animate-in fade-in slide-in-from-right-4">
                <h3 className="text-lg font-medium text-blue-600 border-b pb-2">Informations sur l'école</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Nom de l'école *</label>
                    <input type="text" name="school_name" required value={formData.school_name} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="ex: CS La Prospérité" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Sigle</label>
                    <input type="text" name="sigle" value={formData.sigle} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="ex: CSLP" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Type *</label>
                    <select name="school_type" value={formData.school_type} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                      <option>Maternelle</option>
                      <option>Primaire</option>
                      <option>Secondaire</option>
                      <option>Complexe Scolaire</option>
                      <option>Université</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Province *</label>
                    <input type="text" name="province" required value={formData.province} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Ville *</label>
                    <input type="text" name="city" required value={formData.city} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                  </div>
                </div>
                <button type="button" onClick={() => setStep(2)}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                  Continuer
                </button>
              </div>
            ) : (
              <div className="space-y-4 transition-all animate-in fade-in slide-in-from-right-4">
                <h3 className="text-lg font-medium text-blue-600 border-b pb-2">Compte Administrateur</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Nom Complet du Responsable *</label>
                    <input type="text" name="admin_name" required value={formData.admin_name} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email Professionnel *</label>
                    <input type="email" name="admin_email" required value={formData.admin_email} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Téléphone *</label>
                    <input type="tel" name="admin_phone" required value={formData.admin_phone} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Mot de passe *</label>
                    <input type="password" name="admin_password" required value={formData.admin_password} onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                  </div>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                    Retour
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-2 w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
                    {loading ? 'Création en cours...' : 'Finaliser l\'inscription'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
      <p className="mt-8 text-center text-sm text-gray-600">
        Déjà inscrit ? <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">Se connecter</Link>
      </p>
    </div>
  );
}
