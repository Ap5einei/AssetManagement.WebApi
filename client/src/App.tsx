import { useEffect, useState } from 'react';

interface Asset {
  id: string;
  name: string;
  deviceType: string;
  status: string;
  borrowedBy?: string | null;
  returnDeadline?: string | null;
  lastChecked: string;
}

const API_URL = 'http://localhost:5000/api/assets';

export function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Kaikki');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    deviceType: 'Avain',
    status: 'Vapaa',
    borrowedBy: '',
    returnDeadline: '',
  });

  const fetchAssets = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`API-virhe: ${res.status}`);
      const data = await res.json();
      setAssets(data);
      setError('');
    } catch {
      setError('Yhteys .NET-rajapintaan epäonnistui. Varmista että backend (portti 5000) ja CORS ovat päällä.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleSaveAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Asset = {
      id: formData.id.trim(),
      name: formData.name.trim(),
      deviceType: formData.deviceType,
      status: formData.status,
      borrowedBy: formData.borrowedBy.trim() || null,
      returnDeadline: formData.returnDeadline ? new Date(formData.returnDeadline).toISOString() : null,
      lastChecked: new Date().toISOString(),
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Tallennus epäonnistui. Tarkista että ID on uniikki.');
      setIsModalOpen(false);
      setFormData({ id: '', name: '', deviceType: 'Avain', status: 'Vapaa', borrowedBy: '', returnDeadline: '' });
      fetchAssets();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`Poistetaanko resurssi ${id}?`)) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchAssets();
  };

  const totalCount = assets.length;
  const availableCount = assets.filter((a) => a.status === 'Vapaa').length;
  const borrowedCount = assets.filter((a) => a.status === 'Lainassa').length;
  const maintenanceCount = assets.filter((a) => a.status === 'Huollossa').length;

  const filteredAssets = assets.filter((item) => {
    const matchesStatus = statusFilter === 'Kaikki' || item.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      item.id.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      (item.borrowedBy ?? '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    if (status === 'Vapaa') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'Lainassa') return 'bg-sky-50 text-sky-700 border-sky-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-['Inter',sans-serif]">
      <header className="bg-white border-b border-[#E2E8F0] px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0284C7] text-white flex items-center justify-center font-bold">
              AM
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">AssetManagement</h1>
              <p className="text-xs text-[#64748B]">Enterprise Resource & Key Tracking</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Hae tunnuksella, nimellä tai lainaajalla..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-64 sm:w-80 px-3.5 py-2 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#0284C7]"
            />
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
            >
              + Lisää resurssi
            </button>
          </div>
        </div>
      </header>
            <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-[#E2E8F0]">
            <p className="text-sm text-[#64748B]">Resurssit yhteensä</p>
            <p className="text-2xl font-bold mt-1">{totalCount}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E2E8F0]">
            <p className="text-sm text-[#64748B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Vapaana
            </p>
            <p className="text-2xl font-bold mt-1">{availableCount}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E2E8F0]">
            <p className="text-sm text-[#64748B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-500"></span> Lainassa
            </p>
            <p className="text-2xl font-bold mt-1">{borrowedCount}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-[#E2E8F0]">
            <p className="text-sm text-[#64748B] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span> Huollossa
            </p>
            <p className="text-2xl font-bold mt-1">{maintenanceCount}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden">
          <div className="p-5 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="font-semibold text-base">Resurssien ja laitteiden seuranta</h2>
            <div className="flex gap-2">
              {['Kaikki', 'Vapaa', 'Lainassa', 'Huollossa'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer ${
                    statusFilter === tab
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-[#64748B]">Ladataan resursseja tietokannasta...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-semibold text-[#64748B] uppercase">
                    <th className="py-3.5 px-4">Tunnus</th>
                    <th className="py-3.5 px-4">Nimi</th>
                    <th className="py-3.5 px-4">Tyyppi</th>
                    <th className="py-3.5 px-4">Tila</th>
                    <th className="py-3.5 px-4">Lainaaja</th>
                    <th className="py-3.5 px-4">Palautus</th>
                    <th className="py-3.5 px-4">Tarkistettu</th>
                    <th className="py-3.5 px-4 text-right">Toiminnot</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {filteredAssets.map((asset) => (
                    <tr key={asset.id} className="hover:bg-[#F8FAFC] transition">
                      <td className="py-3.5 px-4 font-mono font-medium text-[#0284C7]">{asset.id}</td>
                      <td className="py-3.5 px-4 font-medium">{asset.name}</td>
                      <td className="py-3.5 px-4 text-[#64748B]">{asset.deviceType}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${getStatusBadge(asset.status)}`}>
                          {asset.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#475569]">{asset.borrowedBy || '-'}</td>
                      <td className="py-3.5 px-4 text-[#64748B]">
                        {asset.returnDeadline ? new Date(asset.returnDeadline).toLocaleString('fi-FI') : '-'}
                      </td>
                      <td className="py-3.5 px-4 text-[#64748B]">
                        {new Date(asset.lastChecked).toLocaleDateString('fi-FI')}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleDelete(asset.id)}
                          className="text-xs text-red-600 hover:underline cursor-pointer"
                        >
                          Poista
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredAssets.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-sm text-[#64748B]">
                        Ei hakuehtoja vastaavia resursseja.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

            {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white text-slate-900 rounded-xl border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Lisää uusi resurssi</h3>
            <form onSubmit={handleSaveAsset} className="space-y-4 text-sm">
              <div>
                <label className="block font-medium text-slate-700 mb-1">Tunnus / ID *</label>
                <input
                  required
                  placeholder="esim. AVAIN-02"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  className="w-full px-3 py-2 bg-white text-slate-900 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Laitteen tai välineen nimi *</label>
                <input
                  required
                  maxLength={100}
                  placeholder="esim. Pääoven yleisavain tai Akkuporakone"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white text-slate-900 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Tyyppi *</label>
                  <select
                    value={formData.deviceType}
                    onChange={(e) => setFormData({ ...formData, deviceType: e.target.value })}
                    className="w-full px-3 py-2 bg-white text-slate-900 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7]"
                  >
                    <option value="Avain">Avain</option>
                    <option value="Työkalu">Työkalu</option>
                    <option value="Tabletti">Tabletti</option>
                    <option value="Kulkukortti">Kulkukortti</option>
                    <option value="Kannettava">Kannettava</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Tila *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-white text-slate-900 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7]"
                  >
                    <option value="Vapaa">Vapaa</option>
                    <option value="Lainassa">Lainassa</option>
                    <option value="Huollossa">Huollossa</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Lainaaja / Haltija (valinnainen)</label>
                <input
                  placeholder="esim. Matti Meikäläinen"
                  value={formData.borrowedBy}
                  onChange={(e) => setFormData({ ...formData, borrowedBy: e.target.value })}
                  className="w-full px-3 py-2 bg-white text-slate-900 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Palautusmääräaika (valinnainen)</label>
                <input
                  type="datetime-local"
                  value={formData.returnDeadline}
                  onChange={(e) => setFormData({ ...formData, returnDeadline: e.target.value })}
                  className="w-full px-3 py-2 bg-white text-slate-900 border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#0284C7]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-white text-slate-700 border border-[#CBD5E1] rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  Peruuta
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0284C7] text-white font-medium rounded-lg hover:bg-[#0369A1] cursor-pointer"
                >
                  Tallenna resurssi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

