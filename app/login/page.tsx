"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import {
  Loader2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  MessageCircle,
  Apple,
} from "lucide-react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [otp, setOtp] = useState("");
  const [otpEmail, setOtpEmail] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      if (response.data.requiresOtp) {
        setOtpEmail(response.data.email);
        setStep("otp");
        toast.success("Verification code sent to your email");
      }
    } catch (err: any) {
      console.error("Login error:", err);

      toast.error(
        err.response?.data?.message || "Invalid credentials. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Enter the 6-digit verification code");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/auth/verify-login-otp", {
        email: otpEmail,
        otp,
      });

      const { user } = response.data;

      localStorage.setItem("user", JSON.stringify(user));

      window.dispatchEvent(new Event("auth-changed"));

      switch (user.role) {
        case "ADMIN":
          router.push("/dashboard/admin");
          break;

        case "CREATOR":
          router.push("/dashboard/creator-dashboard");
          break;

        case "USER":
        default:
          router.push("/dashboard/user");
          break;
      }
    } catch (err: any) {
      console.error("OTP verification error:", err);

      toast.error(err.response?.data?.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
  };

  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-gradient-to-b from-[#cfe3ff] via-[#e8f1ff] to-[#f7f9fc]">
      {/* TOP SAFE AREA / BRANDING */}
      <div className="relative h-[185px] shrink-0 overflow-hidden">
        {/* soft background glow */}
        <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/35 blur-3xl" />
        <div className="absolute -right-16 top-0 h-48 w-48 rounded-full bg-[#b7d7ff]/40 blur-3xl" />

        <div
          className="relative z-10 flex justify-center"
          style={{
            paddingTop: "calc(env(safe-area-inset-top) + 28px)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-white/75 shadow-sm backdrop-blur-md">
              <MessageCircle
                size={22}
                strokeWidth={2.5}
                className="text-[#54A8E8]"
              />
            </div>

            <span className="text-[24px] font-bold tracking-[-0.05em] text-[#18324A]">
              wecall
            </span>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-20 mx-auto -mt-6 w-full max-w-[430px] flex-1 px-4 sm:px-5">
        <div className="rounded-[30px] border border-white/70 bg-white/95 px-5 py-7 shadow-[0_15px_50px_rgba(74,125,170,0.13)] backdrop-blur-xl sm:px-7">
          {step === "credentials" ? (
            <>
              {/* HEADER */}
              <div className="mb-7 text-center">
                <h1 className="text-[27px] font-bold tracking-[-0.04em] text-[#18324A]">
                  Welcome back
                </h1>

                <p className="mt-1.5 text-[14px] text-[#8191A1]">
                  Sign in to continue to WeCall
                </p>
              </div>

              {/* FORM */}
              <form onSubmit={handleLogin} className="space-y-4">
                {/* EMAIL */}
                <div>
                  <label className="mb-2 block pl-1 text-[12px] font-semibold text-[#526579]">
                    Email
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA9B8]"
                    />

                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-[54px] w-full rounded-[16px] border border-[#E1EAF2] bg-[#F8FBFE] pl-11 pr-4 text-[14px] text-[#18324A] outline-none transition placeholder:text-[#AAB6C1] focus:border-[#8CC7F2] focus:bg-white focus:ring-4 focus:ring-[#DCEEFF]"
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <label className="text-[12px] font-semibold text-[#526579]">
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-[12px] font-semibold text-[#54A8E8]"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AA9B8]"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-[54px] w-full rounded-[16px] border border-[#E1EAF2] bg-[#F8FBFE] pl-11 pr-12 text-[14px] text-[#18324A] outline-none transition placeholder:text-[#AAB6C1] focus:border-[#8CC7F2] focus:bg-white focus:ring-4 focus:ring-[#DCEEFF]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA9B8]"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* CONTINUE */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 flex h-[55px] w-full items-center justify-center rounded-[17px] bg-[#54A8E8] text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(84,168,232,0.24)] transition hover:bg-[#469BD9] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 size={21} className="animate-spin" />
                  ) : (
                    "Continue"
                  )}
                </button>
              </form>

              {/* DIVIDER */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#E9EEF3]" />

                <span className="whitespace-nowrap text-[10px] font-semibold tracking-wide text-[#A0ACB7]">
                  OR CONTINUE WITH
                </span>

                <div className="h-px flex-1 bg-[#E9EEF3]" />
              </div>

              {/* GOOGLE / APPLE */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="flex h-[52px] items-center justify-center gap-2.5 rounded-[16px] border border-[#E2E9EF] bg-white text-[13px] font-semibold text-[#314458] shadow-sm transition hover:bg-[#F8FBFD] active:scale-[0.98]"
                >
                  <span className="text-[18px] font-bold">G</span>
                  Google
                </button>

                <button
                  type="button"
                  className="flex h-[52px] items-center justify-center gap-2.5 rounded-[16px] border border-[#E2E9EF] bg-white text-[13px] font-semibold text-[#314458] shadow-sm transition hover:bg-[#F8FBFD] active:scale-[0.98]"
                >
                  <Apple size={19} fill="currentColor" />
                  Apple
                </button>
              </div>

              {/* SIGN UP */}
              <div className="mt-7 text-center">
                <span className="text-[13px] text-[#83919F]">
                  New account?{" "}
                </span>

                <button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="font-bold text-[#54A8E8]"
                >
                  Sign up
                </button>
              </div>
            </>
          ) : (
            <>
              {/* OTP */}
              <div className="mb-7 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F4FD]">
                  <Mail size={24} className="text-[#54A8E8]" />
                </div>

                <h1 className="text-[25px] font-bold tracking-[-0.03em] text-[#18324A]">
                  Verify your email
                </h1>

                <p className="mt-2 text-[14px] leading-5 text-[#8191A1]">
                  We sent a 6-digit verification code to
                </p>

                <p className="mt-1 break-all text-[13px] font-semibold text-[#314458]">
                  {otpEmail}
                </p>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  className="h-[62px] w-full rounded-[17px] border border-[#E1EAF2] bg-[#F8FBFE] text-center text-[25px] font-bold tracking-[0.5em] text-[#18324A] outline-none focus:border-[#8CC7F2] focus:bg-white focus:ring-4 focus:ring-[#DCEEFF]"
                />

                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="flex h-[55px] w-full items-center justify-center rounded-[17px] bg-[#54A8E8] text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(84,168,232,0.24)] transition active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 size={21} className="animate-spin" />
                  ) : (
                    "Verify & Continue"
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("credentials");
                    setOtp("");
                  }}
                  className="w-full py-2 text-[13px] font-semibold text-[#54A8E8]"
                >
                  Change email
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      {/* BOTTOM GRADIENT / SAFE AREA */}
      <div
        className="relative mt-5 min-h-[105px] w-full shrink-0 overflow-hidden bg-gradient-to-t from-[#cfe3ff] via-[#e8f1ff] to-transparent"
        style={{
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="absolute -bottom-20 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full bg-white/35 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center pt-5">
          <div className="flex items-center gap-3 text-[11px] text-[#6E8192]">
            <button type="button" className="hover:text-[#54A8E8]">
              Privacy Policy
            </button>

            <span className="h-1 w-1 rounded-full bg-[#9BAAB7]" />

            <button type="button" className="hover:text-[#54A8E8]">
              Terms & Conditions
            </button>
          </div>

          <p className="mt-2 text-[11px] font-medium text-[#7D91A2]">
            © 2026 WeCall
          </p>
        </div>
      </div>
    </main>
  );
}
