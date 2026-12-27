import React, { useState, useEffect, useRef } from "react";
import {
  X,
  ShieldCheck,
  Phone,
  ArrowLeft,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const DEMO_OTP = "1234";

export default function AuthModal({
  isOpen,
  onClose,
  onAuthSuccess, // (user) => void  — future mein apni state/context mein save karne ke liye
  brand = "OFFGRID",
}) {
  const [authMode, setAuthMode] = useState("select"); // 'select' | 'phone' | 'otp' | 'success'
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loadingProvider, setLoadingProvider] = useState(null); // 'google' | 'facebook' | 'phone' | 'otp'
  const [resendTimer, setResendTimer] = useState(0);
  const [verifiedUser, setVerifiedUser] = useState(null);

  const actionTimer = useRef(null);

  // Modal close hone par sab reset
  useEffect(() => {
    if (!isOpen) {
      clearTimeout(actionTimer.current);
      setAuthMode("select");
      setPhoneNumber("");
      setOtp("");
      setError("");
      setLoadingProvider(null);
      setResendTimer(0);
      setVerifiedUser(null);
    }
  }, [isOpen]);

  // ESC key se close
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  // OTP resend countdown
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  if (!isOpen) return null;

  const completeLogin = (user) => {
    setLoadingProvider(null);
    setVerifiedUser(user);
    setAuthMode("success");
    onAuthSuccess?.(user);

    actionTimer.current = setTimeout(() => {
      onClose?.();
    }, 1300);
  };

  /* ───── Replace with Firebase / NextAuth / Backend later ───── */
  const handleGoogleLogin = () => {
    setError("");
    setLoadingProvider("google");
    actionTimer.current = setTimeout(() => {
      completeLogin({
        name: "Demo Client",
        email: "client@gmail.com",
        provider: "google",
      });
    }, 700);
  };

  const handleFacebookLogin = () => {
    setError("");
    setLoadingProvider("facebook");
    actionTimer.current = setTimeout(() => {
      completeLogin({
        name: "Demo Client",
        email: "client@facebook.com",
        provider: "facebook",
      });
    }, 700);
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    const digits = phoneNumber.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setError("");
    setLoadingProvider("phone");
    actionTimer.current = setTimeout(() => {
      setLoadingProvider(null);
      setOtp("");
      setResendTimer(30);
      setAuthMode("otp");
    }, 650);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.trim() !== DEMO_OTP) {
      setError(`Invalid OTP. For demo, enter ${DEMO_OTP}.`);
      return;
    }

    setError("");
    setLoadingProvider("otp");
    actionTimer.current = setTimeout(() => {
      completeLogin({
        name: "Verified Member",
        phone: `+91 ${phoneNumber.replace(/\D/g, "")}`,
        provider: "phone",
      });
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-[3000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-neutral-900 space-y-6"
      >
        {/* Subtle top accent line */}
        <span className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-neutral-900 via-amber-500 to-neutral-900" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 h-8 w-8 rounded-full flex items-center justify-center text-neutral-400 hover:bg-neutral-100 hover:text-black transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Success View */}
        {authMode === "success" ? (
          <div className="py-6 text-center space-y-3">
            <div className="mx-auto h-12 w-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <CheckCircle2 size={24} />
            </div>
            <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-bold tracking-tight">
              Welcome In
            </h3>
            <p className="text-xs text-neutral-500">
              Signed in as{" "}
              <span className="font-semibold text-neutral-900">
                {verifiedUser?.email || verifiedUser?.phone}
              </span>
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="text-center space-y-1.5 pt-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-600">
                Private Access
              </p>
              <h3 className="font-['Cormorant_Garamond',serif] text-3xl font-bold tracking-tight">
                Welcome to {brand}
              </h3>
              <p className="text-xs text-neutral-500 font-light">
                {authMode === "otp"
                  ? `Enter the 4-digit code sent to +91 ${phoneNumber.replace(/\D/g, "")}`
                  : "Sign in or create an account to continue."}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-800 text-center">
                {error}
              </div>
            )}

            {/* Mode 1: Select Provider */}
            {authMode === "select" && (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={!!loadingProvider}
                  onClick={handleGoogleLogin}
                  className="w-full bg-black text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 active:scale-[.99] disabled:opacity-70 transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  {loadingProvider === "google" ? (
                    <Loader2 size={15} className="animate-spin text-amber-400" />
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                  )}
                  Continue with Google
                </button>

                <button
                  type="button"
                  disabled={!!loadingProvider}
                  onClick={handleFacebookLogin}
                  className="w-full bg-[#1877F2] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#1565d8] active:scale-[.99] disabled:opacity-70 transition-all flex items-center justify-center gap-3 cursor-pointer"
                >
                  {loadingProvider === "facebook" ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  )}
                  Continue with Facebook
                </button>

                <div className="flex items-center py-2">
                  <div className="flex-grow border-t border-neutral-200" />
                  <span className="px-3 text-[10px] uppercase tracking-widest text-neutral-400">
                    Or
                  </span>
                  <div className="flex-grow border-t border-neutral-200" />
                </div>

                <button
                  type="button"
                  disabled={!!loadingProvider}
                  onClick={() => {
                    setError("");
                    setAuthMode("phone");
                  }}
                  className="w-full bg-neutral-100 border border-neutral-200 text-neutral-900 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-200/80 hover:border-neutral-300 active:scale-[.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone size={14} className="text-amber-600" />
                  Continue with Phone
                </button>
              </div>
            )}

            {/* Mode 2: Phone Input */}
            {authMode === "phone" && (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div className="space-y-2 text-left">
                  <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold block">
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <span className="bg-neutral-100 border border-neutral-200 rounded-xl px-3.5 py-3 text-xs font-medium text-neutral-700 flex items-center">
                      +91
                    </span>
                    <input
                      type="tel"
                      autoFocus
                      maxLength={10}
                      placeholder="9876543210"
                      value={phoneNumber}
                      onChange={(e) =>
                        setPhoneNumber(e.target.value.replace(/\D/g, ""))
                      }
                      className="w-full bg-neutral-100 border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loadingProvider === "phone"}
                  className="w-full bg-black text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 active:scale-[.99] disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loadingProvider === "phone" && (
                    <Loader2 size={15} className="animate-spin text-amber-400" />
                  )}
                  Send Verification OTP
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setAuthMode("select");
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-neutral-500 hover:text-black pt-1 cursor-pointer transition-colors"
                >
                  <ArrowLeft size={13} /> Back to options
                </button>
              </form>
            )}

            {/* Mode 3: OTP Verify */}
            {authMode === "otp" && (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="space-y-2 text-left">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                      Enter OTP
                    </label>
                    <span className="text-[10px] font-mono text-amber-600">
                      Demo OTP: {DEMO_OTP}
                    </span>
                  </div>
                  <input
                    type="text"
                    autoFocus
                    maxLength={4}
                    inputMode="numeric"
                    placeholder="• • • •"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-neutral-100 border border-neutral-200 rounded-xl px-4 py-3 text-center text-lg font-mono tracking-[0.5em] text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:bg-white transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loadingProvider === "otp"}
                  className="w-full bg-black text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 active:scale-[.99] disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loadingProvider === "otp" && (
                    <Loader2 size={15} className="animate-spin text-amber-400" />
                  )}
                  Verify &amp; Continue
                </button>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setAuthMode("phone");
                    }}
                    className="inline-flex items-center gap-1 text-neutral-500 hover:text-black cursor-pointer"
                  >
                    <ArrowLeft size={13} /> Change number
                  </button>

                  {resendTimer > 0 ? (
                    <span className="text-neutral-400 font-mono text-[11px]">
                      Resend in {resendTimer}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setResendTimer(30);
                      }}
                      className="text-amber-600 font-semibold hover:text-amber-700 cursor-pointer"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </form>
            )}
          </>
        )}

        {/* Footer */}
        <div className="pt-4 border-t border-neutral-100 text-center">
          <p className="text-[10px] text-neutral-400 tracking-wider flex items-center justify-center gap-1.5">
            <ShieldCheck size={13} className="text-amber-600" />
            Secure 256-Bit Encrypted Authentication
          </p>
        </div>
      </div>
    </div>
  );
}
