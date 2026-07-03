import { useEffect, useMemo, useState } from "react";
import { LuX, LuPlus, LuTrash2 } from "react-icons/lu";

const fmt = (val) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(val);

export default function ServiceForm({ open, onClose, onSubmit, initialData, serviceTypes = [], spareparts = [] }) {
  const [form, setForm] = useState({
    nama_pelanggan: "", no_hp: "", tanggal_servis: "",
    nama_kendaraan: "", plat_kendaraan: "", service_type_id: "",
    status: "Belum Dikerjakan",
  });
  const [selectedSpareparts, setSelectedSpareparts] = useState([]);

  useEffect(() => {
    if (!open) return;
    if (initialData) {
      setForm({
        nama_pelanggan:  initialData.nama_pelanggan  || "",
        no_hp:           initialData.no_hp           || "",
        tanggal_servis:  initialData.tanggal_servis  || "",
        nama_kendaraan:  initialData.nama_kendaraan  || "",
        plat_kendaraan:  initialData.plat_kendaraan  || "",
        service_type_id: initialData.service_type_id || "",
        status:          initialData.status          || "Belum Dikerjakan",
      });
      setSelectedSpareparts(
        initialData.service_spareparts?.map((item) => ({
          sparepart_id: item.sparepart_id,
          qty: item.jumlah,
        })) || []
      );
    } else {
      setForm({ nama_pelanggan: "", no_hp: "", tanggal_servis: "", nama_kendaraan: "", plat_kendaraan: "", service_type_id: "", status: "Belum Dikerjakan" });
      setSelectedSpareparts([]);
    }
  }, [open, initialData]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const selectedServiceType = useMemo(
    () => serviceTypes.find((item) => item.id === Number(form.service_type_id)) || null,
    [form.service_type_id, serviceTypes]
  );

  const biayaServis = selectedServiceType ? Number(selectedServiceType.harga_servis) : 0;

  const totalSparepart = useMemo(
    () =>
      selectedSpareparts.reduce((total, item) => {
        const sp = spareparts.find((s) => s.id === Number(item.sparepart_id));
        return total + Number(sp?.harga_jual || 0) * Number(item.qty);
      }, 0),
    [selectedSpareparts, spareparts]
  );

  const totalBiaya = biayaServis + totalSparepart;

  const addSparepart    = () => setSelectedSpareparts([...selectedSpareparts, { sparepart_id: "", qty: 1 }]);
  const removeSparepart = (i) => setSelectedSpareparts(selectedSpareparts.filter((_, idx) => idx !== i));
  const updateSparepart = (i, field, value) => {
    const updated = [...selectedSpareparts];
    updated[i][field] = value;
    setSelectedSpareparts(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, spareparts: selectedSpareparts });
  };

  if (!open) return null;

  const inputClass = "h-11 w-full rounded-2xl border border-white/10 bg-[#1C1C1C] px-4 text-sm text-white outline-none focus:border-orange-500 transition";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 sm:p-6 backdrop-blur-sm">
      <div className="my-4 w-full max-w-5xl rounded-3xl border border-white/10 bg-[#141414] shadow-2xl">

        {/* HEADER */}
        <div className="flex items-start justify-between border-b border-white/10 px-5 sm:px-8 py-5 sm:py-6">
          <div>
            <h2 className="text-xl sm:text-3xl font-semibold text-white">
              {initialData ? "Edit Pelayanan Servis" : "Tambah Pelayanan Servis"}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Lengkapi informasi pelanggan, kendaraan, dan sparepart.
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <LuX size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-4 sm:p-8">
          {/* DATA PELANGGAN + KENDARAAN */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {/* Pelanggan */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6">
              <h3 className="mb-5 text-base sm:text-lg font-semibold text-white">Data Pelanggan</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Nama Pelanggan</label>
                  <input type="text" name="nama_pelanggan" value={form.nama_pelanggan} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Nomor HP</label>
                  <input type="text" name="no_hp" value={form.no_hp} onChange={handleChange} className={inputClass} />
                </div>
              </div>
            </div>

            {/* Kendaraan */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6">
              <h3 className="mb-5 text-base sm:text-lg font-semibold text-white">Data Kendaraan</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Nama Kendaraan</label>
                  <input type="text" name="nama_kendaraan" value={form.nama_kendaraan} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Plat Kendaraan</label>
                  <input type="text" name="plat_kendaraan" value={form.plat_kendaraan} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Tanggal Servis</label>
                  <input type="date" name="tanggal_servis" value={form.tanggal_servis} onChange={handleChange} className={inputClass} />
                </div>
              </div>
            </div>
          </div>

          {/* DETAIL SERVIS */}
          <div className="mt-4 sm:mt-6 rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <h3 className="mb-5 text-base sm:text-lg font-semibold text-white">Detail Servis</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Jenis Servis</label>
                <select name="service_type_id" value={form.service_type_id} onChange={handleChange} className={inputClass}>
                  <option value="">Pilih Jenis Servis</option>
                  {serviceTypes.map((item) => (
                    <option key={item.id} value={item.id}>{item.nama_servis}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm text-zinc-400">Status</label>
                <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
                  <option value="Belum Dikerjakan">Belum Dikerjakan</option>
                  <option value="Sedang Dikerjakan">Sedang Dikerjakan</option>
                  <option value="Selesai">Selesai</option>
                </select>
              </div>
            </div>

            {/* SPAREPART */}
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-semibold text-white">Sparepart Digunakan</h3>
                <button
                  type="button"
                  onClick={addSparepart}
                  className="flex items-center gap-1.5 rounded-xl bg-orange-600 px-3 py-2 text-xs sm:text-sm font-medium text-white hover:bg-orange-700"
                >
                  <LuPlus size={15} /> Tambah
                </button>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[500px]">
                  <thead className="border-b border-white/10 bg-white/5 text-xs sm:text-sm text-zinc-400">
                    <tr>
                      <th className="px-4 py-3 text-left">Sparepart</th>
                      <th className="px-4 py-3 text-center">Qty</th>
                      <th className="px-4 py-3 text-right">Harga</th>
                      <th className="px-4 py-3 text-right">Subtotal</th>
                      <th className="px-4 py-3 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedSpareparts.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-sm text-zinc-500">
                          Belum ada sparepart dipilih.
                        </td>
                      </tr>
                    ) : (
                      selectedSpareparts.map((item, index) => {
                        const sp = spareparts.find((s) => s.id === Number(item.sparepart_id));
                        const subtotal = Number(sp?.harga_jual || 0) * Number(item.qty);
                        return (
                          <tr key={index} className="border-b border-white/10">
                            <td className="px-4 py-3">
                              <select
                                value={item.sparepart_id}
                                onChange={(e) => updateSparepart(index, "sparepart_id", e.target.value)}
                                className="h-10 w-full rounded-xl border border-white/10 bg-[#1C1C1C] px-3 text-sm text-white outline-none"
                              >
                                <option value="">Pilih Sparepart</option>
                                {spareparts.map((s) => (
                                  <option key={s.id} value={s.id}>{s.nama_barang}</option>
                                ))}
                              </select>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <input
                                type="number" min="1" value={item.qty}
                                onChange={(e) => updateSparepart(index, "qty", e.target.value)}
                                className="h-10 w-16 rounded-xl border border-white/10 bg-[#1C1C1C] text-center text-sm text-white outline-none"
                              />
                            </td>
                            <td className="px-4 py-3 text-right text-sm text-white">{fmt(sp?.harga_jual || 0)}</td>
                            <td className="px-4 py-3 text-right text-sm font-medium text-green-400">{fmt(subtotal)}</td>
                            <td className="px-4 py-3 text-center">
                              <button
                                type="button"
                                onClick={() => removeSparepart(index)}
                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white mx-auto"
                              >
                                <LuTrash2 size={15} />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t border-white/10 bg-[#101010] px-4 sm:px-8 py-5 sm:py-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Rincian biaya */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-6">
                <span className="w-36 text-zinc-400">Biaya Servis</span>
                <span className="font-medium text-white">{fmt(biayaServis)}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="w-36 text-zinc-400">Total Sparepart</span>
                <span className="font-medium text-white">{fmt(totalSparepart)}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="w-36 text-base font-semibold text-white">Total Biaya</span>
                <span className="text-xl font-bold text-orange-500">{fmt(totalBiaya)}</span>
              </div>
            </div>

            {/* Tombol aksi */}
            <div className="flex items-center gap-3">
              <button
                type="button" onClick={onClose}
                className="rounded-2xl border border-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                Batal
              </button>
              <button
                type="button" onClick={handleSubmit}
                className="rounded-2xl bg-orange-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-orange-700"
              >
                {initialData ? "Simpan Perubahan" : "Simpan Pelayanan"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}