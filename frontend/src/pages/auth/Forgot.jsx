import { Link } from "react-router-dom";

export default function Forgot() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black p-4 font-sans">
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#2a2a2a] bg-[#333333] shadow-2xl md:flex-row md:min-h-[480px]">

        {/* KIRI */}
        <div className="relative hidden flex-col items-center justify-center overflow-hidden p-10 md:flex md:w-1/2">
          <img src="/img/bg-bengkel.jpg" alt="Background Bengkel" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <img src="/img/logo-bengkel.png" alt="logo" className="mb-6 w-40 drop-shadow-lg" />
            <h2 className="mb-3 text-3xl font-extrabold tracking-wide text-white drop-shadow-md">Bengkel App</h2>
            <p className="max-w-xs text-sm leading-relaxed text-gray-300">
              Solusi terbaik untuk manajemen bengkel Anda. Kelola pelanggan, order, dan layanan dengan mudah.
            </p>
          </div>
        </div>

        {/* KANAN */}
        <div className="flex w-full flex-col items-center justify-center p-6 sm:p-10 md:w-1/2">
          <div className="mb-6 flex flex-col items-center md:hidden">
            <img src="/img/logo-bengkel.png" alt="logo" className="w-32" />
          </div>

          <div className="w-full max-w-sm">
            <div className="mb-7 text-left">
              <h2 className="mb-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">Forgot Password? 🔑</h2>
              <p className="text-sm text-gray-400">
                Masukkan email Anda dan kami akan mengirimkan link untuk mereset password.
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-300">Email Address</label>
                <input type="email" required placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#444] bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-[#F24822] focus:ring-4 focus:ring-[#F24822]/20" />
              </div>
              <button type="submit"
                className="mt-2 w-full rounded-xl bg-[#F24822] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#F24822]/20 transition-all hover:bg-[#d63f1e] active:bg-[#b9361a]">
                Send Reset Link
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-gray-400">
              Ingat password Anda?{" "}
              <Link to="/login" className="font-bold text-[#F24822] hover:opacity-80 transition-colors">
                Kembali ke Login
              </Link>
            </p>
          </div>

          <p className="mt-10 text-xs text-gray-500">© 2026 Bengkel Twin Motor. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}