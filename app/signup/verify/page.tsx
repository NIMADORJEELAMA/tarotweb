// "use client";

// import { useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import api from "@/lib/axios";

// export default function VerifySignupPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const email = searchParams.get("email") || "";

//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleVerify = async (e: React.FormEvent) => {
//     e.preventDefault();

//     setError("");

//     if (otp.length !== 6) {
//       setError("Enter the 6-digit verification code.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await api.post("/auth/verify-signup-otp", {
//         email,
//         otp,
//       });

//       const user = response.data.user;

//       window.dispatchEvent(new Event("auth-changed"));

//       router.replace("/login");
//     } catch (err: any) {
//       setError(err?.response?.data?.message || "Invalid verification code.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-white flex items-center justify-center px-5">
//       <div className="w-full max-w-[420px]">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-[#172033]">
//             Verify your email
//           </h1>

//           <p className="mt-2 text-sm text-gray-500">
//             We sent a 6-digit code to
//           </p>

//           <p className="mt-1 font-semibold text-[#263447]">{email}</p>
//         </div>

//         <form onSubmit={handleVerify} className="space-y-4">
//           <input
//             type="text"
//             inputMode="numeric"
//             maxLength={6}
//             value={otp}
//             onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
//             placeholder="000000"
//             className="w-full rounded-xl border border-gray-200 px-4 py-4 text-center text-2xl tracking-[0.5em] outline-none focus:border-blue-500"
//           />

//           {error && <p className="text-sm text-red-500">{error}</p>}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white disabled:opacity-60"
//           >
//             {loading ? "Verifying..." : "Verify email"}
//           </button>
//         </form>

//         <button
//           type="button"
//           onClick={() => router.push("/login")}
//           className="mt-6 w-full text-center text-sm font-medium text-gray-500"
//         >
//           Back to login
//         </button>
//       </div>
//     </main>
//   );
// }

"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/axios";

function VerifySignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    if (otp.length !== 6) {
      setError("Enter the 6-digit verification code.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/verify-signup-otp", {
        email,
        otp,
      });

      window.dispatchEvent(new Event("auth-changed"));

      router.replace("/login");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Invalid verification code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-5">
      <div className="w-full max-w-[420px]">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#172033]">
            Verify your email
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            We sent a 6-digit code to
          </p>

          <p className="mt-1 font-semibold text-[#263447]">{email}</p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="000000"
            className="w-full rounded-xl border border-gray-200 px-4 py-4 text-center text-2xl tracking-[0.5em] outline-none focus:border-blue-500"
          />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify email"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="mt-6 w-full text-center text-sm font-medium text-gray-500"
        >
          Back to login
        </button>
      </div>
    </main>
  );
}

export default function VerifySignupPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white flex items-center justify-center">
          <p className="text-sm text-gray-500">Loading verification...</p>
        </main>
      }
    >
      <VerifySignupContent />
    </Suspense>
  );
}
