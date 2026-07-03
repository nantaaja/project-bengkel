import { useState } from "react";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { ImSpinner2 } from "react-icons/im";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google";
import api from "../../api/axios";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      setLoading(true);
      setError("");
      try {
        const res = await api.post("/auth/google", { access_token: codeResponse.access_token });
        if (res.status === 200) {
          localStorage.setItem("ACCESS_TOKEN", res.data.access_token);
          localStorage.setItem("USER_EMAIL", res.data.user.email);
          localStorage.setItem("USER_ROLE", res.data.user.role);
          window.location.href = res.data.user.role === "Owner" ? "/owner" : "/";
        }
      } catch (err) {
        setError(err.response?.data?.message || "Terjadi kesalahan saat memproses login.");
      } finally {
        setLoading(false);
      }
    },
    onError: () => setError("Proses Login Google dibatalkan."),
  });

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-black p-4 font-sans">
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#2a2a2a] bg-[#333333] shadow-2xl md:flex-row md:min-h-[560px]">

        {/* KIRI — gambar (hidden di mobile) */}
        <div className="relative hidden flex-col items-center justify-center overflow-hidden p-10 md:flex md:w-1/2">
          <img src="/img/bg-bengkel.jpg" alt="Background Bengkel" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/80" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <img src="/img/logo-bengkel.png" alt="logo" className="mb-6 w-40 drop-shadow-lg" />
            <h2 className="mb-3 text-3xl font-extrabold tracking-wide text-white drop-shadow-md">Bengkel App</h2>
            <p className="max-w-xs text-sm leading-relaxed text-gray-300">
              Solusi terbaik untuk manajemen bengkel Anda. Kelola sparepart, pelayanan, dan keuangan dengan mudah.
            </p>
          </div>
        </div>

        {/* KANAN — form */}
        <div className="flex w-full flex-col items-center justify-center p-6 sm:p-10 md:w-1/2">
          {/* Logo di mobile */}
          <div className="mb-6 flex flex-col items-center md:hidden">
            <img src="/img/logo-bengkel.png" alt="logo" className="w-32" />
          </div>

          <div className="w-full max-w-sm">
            <div className="mb-8 text-left">
              <h2 className="mb-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">Welcome Back 👋</h2>
              <p className="text-sm text-gray-400">Silakan login menggunakan akun Google Anda.</p>
            </div>

            {error && (
              <div className="mb-5 flex items-center rounded-r-lg border-l-4 border-red-500 bg-red-900/20 p-4 text-sm text-red-400">
                <BsFillExclamationDiamondFill className="me-3 shrink-0 text-lg text-red-500" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {loading && (
              <div className="mb-5 flex items-center rounded-r-lg border-l-4 border-gray-600 bg-black/50 p-4 text-sm text-gray-300">
                <ImSpinner2 className="me-3 shrink-0 animate-spin text-lg text-white" />
                <span className="font-medium">Memproses data...</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => loginWithGoogle()}
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3.5 text-sm font-bold text-gray-800 shadow-sm transition-all hover:bg-gray-100 active:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FcGoogle className="text-xl" />
              {loading ? "Memproses..." : "Sign in with Google"}
            </button>
          </div>

          <p className="mt-10 text-xs text-gray-500">© 2026 Bengkel Twin Motor. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}