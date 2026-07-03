import { useState, useEffect } from "react";
import { LuPackage, LuWrench } from "react-icons/lu";
import dashboardService from "../services/dashboardService";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [stats, setStats]     = useState({ total_sparepart: 0, total_servis: 0 });
  const [stockChart, setStockChart]       = useState([]);
  const [priorityStock, setPriorityStock] = useState([]);
  const [barangMasukTerbaru, setBarangMasukTerbaru]   = useState([]);
  const [barangKeluarTerbaru, setBarangKeluarTerbaru] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const response = await dashboardService.getDashboard();
        const data = response.data.data;
        setStats(data.stats);
        setStockChart(data.stock_chart);
        setPriorityStock(data.priority_stock);
        setBarangMasukTerbaru(data.barang_masuk_terbaru);
        setBarangKeluarTerbaru(data.barang_keluar_terbaru);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat data. Pastikan server backend berjalan.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const maxStock = Math.max(...stockChart.map((i) => i.total), 1);

  if (loading) return (
    <div className="flex h-full items-center justify-center p-6">
      <p className="text-zinc-400">Memuat data dashboard...</p>
    </div>
  );
  if (error) return (
    <div className="flex h-full items-center justify-center p-6">
      <p className="text-red-400">{error}</p>
    </div>
  );

  return (
    <div className="p-3 sm:p-6">
      {/* TITLE */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-4xl font-semibold text-white">Dashboard</h1>
          <p className="mt-1 text-sm sm:text-base text-zinc-400">Berikut ringkasan data secara keseluruhan</p>
        </div>
        <button className="self-start h-10 rounded-xl border border-white/10 bg-white/10 px-4 text-sm text-zinc-300">
          Month
        </button>
      </div>

      {/* CARDS — Total Sparepart & Total Pelayanan Servis */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {/* Total Sparepart */}
        <div className="w-full overflow-hidden rounded-3xl border border-white/10 bg-orange-600">
          <div className="p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-white text-black">
                <LuPackage size={26} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-2xl font-bold text-white">Total Sparepart</h2>
                <h1 className="mt-1 text-4xl sm:text-6xl font-bold text-white">{stats.total_sparepart}</h1>
                <p className="mt-1 text-sm text-orange-100">Semua Sparepart Terdaftar</p>
              </div>
            </div>
          </div>
        </div>

        {/* Total Pelayanan Servis */}
        <div className="w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-800">
          <div className="p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-white text-black">
                <LuWrench size={26} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base sm:text-2xl font-bold text-white">Total Pelayanan Servis</h2>
                <h1 className="mt-1 text-4xl sm:text-6xl font-bold text-white">{stats.total_servis}</h1>
                <p className="mt-1 text-sm text-zinc-400">Semua Servis Terdaftar</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHART + PRIORITAS */}
      <div className="mt-4 sm:mt-5 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
        {/* BAR CHART RINGKASAN STOK */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl text-white">Ringkasan Stok</h2>
            <span className="text-sm text-zinc-400">{new Date().getFullYear()}</span>
          </div>

          <div className="flex h-[160px] sm:h-[200px] items-end gap-1 overflow-hidden">
            {stockChart.map((item, index) => (
              <div key={index} className="group flex min-w-0 flex-1 flex-col items-center gap-1">
                <span className="hidden text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
                  {item.total > 0 ? item.total : "0"}
                </span>
                <div
                  style={{
                    height: `${Math.round((item.total / maxStock) * 140)}px`,
                    minHeight: item.total > 0 ? "4px" : "0px",
                  }}
                  className="w-full rounded-t-md bg-gradient-to-t from-zinc-800 to-orange-500 transition-all group-hover:to-orange-400"
                />
                <span className="block text-[8px] font-medium text-zinc-400 sm:hidden">
                  {item.month.slice(0, 1)}
                </span>
                <span className="hidden text-[10px] font-medium text-zinc-400 sm:block">
                  {item.month.slice(0, 3)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* PRIORITAS STOK */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl text-white">Prioritas Stok</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[340px]">
              <thead className="text-sm text-zinc-400">
                <tr>
                  <th className="pb-3 text-left">Sparepart</th>
                  <th className="pb-3 text-left">Stok</th>
                  <th className="pb-3 text-left">Min</th>
                  <th className="pb-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {priorityStock.length === 0 ? (
                  <tr><td colSpan={4} className="py-6 text-center text-sm text-zinc-500">Tidak ada data sparepart.</td></tr>
                ) : (
                  priorityStock.map((item) => (
                    <tr key={item.id} className="border-t border-white/10">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-zinc-400">
                            <LuPackage size={16} />
                          </div>
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-white">{item.name}</h3>
                            <p className="text-xs text-zinc-500">{item.code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-sm text-white">{item.stock}</td>
                      <td className="text-sm text-white">{item.minimum}</td>
                      <td>
                        <span className={`rounded-full px-2 py-1 text-xs ${item.status === "Kritis" ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* BARANG MASUK & KELUAR TERBARU */}
      <div className="mt-4 sm:mt-5 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
        {/* BARANG MASUK */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <h2 className="mb-4 text-lg sm:text-xl text-white">Barang Masuk Terbaru</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px]">
              <thead className="text-sm text-zinc-400">
                <tr>
                  <th className="pb-3 text-left">Tanggal</th>
                  <th className="pb-3 text-left">No. Transaksi</th>
                  <th className="pb-3 text-left">Supplier</th>
                  <th className="pb-3 text-left">Total</th>
                </tr>
              </thead>
              <tbody>
                {barangMasukTerbaru.length === 0 ? (
                  <tr><td colSpan={4} className="py-6 text-center text-sm text-zinc-500">Belum ada data.</td></tr>
                ) : (
                  barangMasukTerbaru.map((item) => (
                    <tr key={item.id} className="border-t border-white/10">
                      <td className="py-3 text-sm text-white">{item.tanggal}</td>
                      <td className="text-sm text-zinc-300">{item.transaksi}</td>
                      <td className="text-sm text-zinc-300">{item.supplier}</td>
                      <td className="text-sm text-white">{item.total}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* BARANG KELUAR */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5">
          <h2 className="mb-4 text-lg sm:text-xl text-white">Barang Keluar Terbaru</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px]">
              <thead className="text-sm text-zinc-400">
                <tr>
                  <th className="pb-3 text-left">Tanggal</th>
                  <th className="pb-3 text-left">No. Transaksi</th>
                  <th className="pb-3 text-left">Tujuan</th>
                  <th className="pb-3 text-left">Total</th>
                </tr>
              </thead>
              <tbody>
                {barangKeluarTerbaru.length === 0 ? (
                  <tr><td colSpan={4} className="py-6 text-center text-sm text-zinc-500">Belum ada data.</td></tr>
                ) : (
                  barangKeluarTerbaru.map((item) => (
                    <tr key={item.id} className="border-t border-white/10">
                      <td className="py-3 text-sm text-white">{item.tanggal}</td>
                      <td className="text-sm text-zinc-300">{item.transaksi}</td>
                      <td className="text-sm text-zinc-300">{item.tujuan}</td>
                      <td className="text-sm text-white">{item.total}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}