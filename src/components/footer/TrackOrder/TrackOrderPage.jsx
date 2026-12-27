import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Package,
  Search,
  Sparkles,
  CheckCircle2,
  Truck,
  MapPin,
  Clock,
  Copy,
  Mail,
  Phone,
  X,
  ArrowUpRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import {
  SAMPLE_ORDERS,
  TRACK_ORDER_STATUS_STEPS,
  TRACK_SUPPORT_INFO,
} from "./TrackOrderData.js";

/* ───────────── Animations (pure CSS, koi extra package nahi) ───────────── */
const TRACK_CSS = `
@keyframes to-up   { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
@keyframes to-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes to-rule { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes to-toast {
  0%   { opacity: 0; transform: translateY(24px) scale(.96) }
  8%   { opacity: 1; transform: translateY(0) scale(1) }
  90%  { opacity: 1; transform: translateY(0) scale(1) }
  100% { opacity: 0; transform: translateY(12px) scale(.98) }
}
@keyframes to-progress { from { transform: scaleX(1) } to { transform: scaleX(0) } }
@keyframes to-drift { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(-40px,20px) scale(1.2) } }
@keyframes to-sheen { from { transform: translateX(-130%) } to { transform: translateX(130%) } }
@keyframes to-pulse { 0% { box-shadow: 0 0 0 0 rgba(217,119,6,.45) } 100% { box-shadow: 0 0 0 10px rgba(217,119,6,0) } }

.to-up   { animation: to-up .8s cubic-bezier(.22,1,.36,1) both }
.to-fade { animation: to-fade .5s ease-out both }
.to-rule { transform-origin: left; animation: to-rule 1s cubic-bezier(.22,1,.36,1) both }
.to-toast { animation: to-toast 3s cubic-bezier(.22,1,.36,1) both }
.to-progress { transform-origin: left; animation: to-progress 3s linear both }
.to-blob { animation: to-drift 16s ease-in-out infinite }
.to-pulse { animation: to-pulse 2s ease-out infinite }
.to-btn:hover .to-sheen { animation: to-sheen .9s ease-out }

.to-reveal { opacity: 0; transform: translateY(28px); transition: opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1) }
.to-reveal.to-in { opacity: 1; transform: translateY(0) }

@media (prefers-reduced-motion: reduce) {
  .to-up, .to-fade, .to-rule, .to-toast, .to-progress, .to-blob, .to-pulse, .to-btn:hover .to-sheen { animation: none !important }
  .to-reveal { opacity: 1; transform: none; transition: none }
}
`;

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`to-reveal ${seen ? "to-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default function TrackOrderPage({
  onBackToHome,
  brand = "OFFGRID",
  orders = SAMPLE_ORDERS,
}) {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const toastTimer = useRef(null);
  const lookupTimer = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current);
      clearTimeout(lookupTimer.current);
    };
  }, []);

  const triggerToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  };

  const runLookup = (rawId) => {
    const lookupKey = rawId.trim().toUpperCase();
    if (!lookupKey) {
      setError("Please enter your Order ID to locate your shipment.");
      return;
    }

    setError("");
    setIsLoading(true);
    setOrder(null);
    clearTimeout(lookupTimer.current);

    lookupTimer.current = setTimeout(() => {
      const found = orders[lookupKey];
      setIsLoading(false);

      if (!found) {
        setError(
          `No shipment found for "${lookupKey}". Try ${Object.keys(orders).join(" or ")}.`
        );
        return;
      }

      if (email.trim() && found.email.toLowerCase() !== email.trim().toLowerCase()) {
        setError("Order ID and email do not match our records.");
        return;
      }

      setOrder(found);
      triggerToast(`Order ${found.id} located`);
    }, 650);
  };

  const handleTrack = (e) => {
    e.preventDefault();
    runLookup(orderId);
  };

  const copyTracking = () => {
    if (!order) return;
    navigator.clipboard?.writeText(order.trackingNumber);
    triggerToast("Tracking number copied");
  };

  const sampleIds = Object.keys(orders);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-['Inter',sans-serif] selection:bg-neutral-200 selection:text-black pb-16">
      <style>{TRACK_CSS}</style>

      {/* Toast */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="to-toast fixed bottom-6 right-6 z-[2000] overflow-hidden bg-black text-white pl-6 pr-7 py-3.5 rounded-2xl shadow-2xl text-xs font-semibold tracking-wider uppercase flex items-center gap-2.5"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toast.msg}</span>
          <span className="to-progress absolute left-0 bottom-0 h-[2px] w-full bg-amber-400" />
        </div>
      )}

      {/* 1. Header */}
      <div className="relative max-w-4xl mx-auto px-4 py-8 sm:py-12 flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="to-fade group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-600 hover:text-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Store
        </button>
        <span
          className="to-fade text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-semibold"
          style={{ animationDelay: ".15s" }}
        >
          {brand} Logistics
        </span>
        <span
          className="to-rule absolute left-4 right-4 bottom-0 h-px bg-neutral-200"
          style={{ animationDelay: ".2s" }}
        />
      </div>

      {/* 2. Hero */}
      <section className="relative max-w-4xl mx-auto px-4 pt-10 pb-8 text-center space-y-3">
        <div className="to-blob pointer-events-none absolute left-1/2 top-0 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-200/40 blur-3xl" />

        <div
          className="to-up relative inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase bg-neutral-100 px-3 py-1 rounded-full text-neutral-700"
          style={{ animationDelay: ".25s" }}
        >
          <span className="to-pulse h-1.5 w-1.5 rounded-full bg-amber-600" />
          <Package size={12} className="text-amber-600" /> Live Shipment Dispatch
        </div>

        <h1
          className="to-up relative font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl font-bold tracking-tight"
          style={{ animationDelay: ".38s" }}
        >
          Track Your Order
        </h1>

        <p
          className="to-up relative text-xs sm:text-sm text-neutral-500 max-w-lg mx-auto font-light leading-relaxed"
          style={{ animationDelay: ".5s" }}
        >
          Enter your {brand} order reference below to follow your garment from our atelier straight to your doorstep.
        </p>

        {/* Lookup Form */}
        <form
          onSubmit={handleTrack}
          className="to-up relative max-w-2xl mx-auto pt-6"
          style={{ animationDelay: ".62s" }}
        >
          <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-3 sm:p-4 shadow-sm transition-all duration-500 focus-within:border-black focus-within:bg-white focus-within:shadow-[0_14px_40px_-20px_rgba(0,0,0,0.25)]">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="relative sm:col-span-5 flex items-center">
                <Search size={15} className="absolute left-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Order ID (e.g. OFG-2026-8841)"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="w-full bg-white border border-neutral-200 rounded-2xl pl-10 pr-8 py-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
                />
                {orderId && (
                  <button
                    type="button"
                    onClick={() => {
                      setOrderId("");
                      setError("");
                    }}
                    aria-label="Clear order ID"
                    className="to-fade absolute right-2.5 p-1 rounded-full text-neutral-400 hover:text-black cursor-pointer"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <div className="relative sm:col-span-4 flex items-center">
                <Mail size={15} className="absolute left-4 text-neutral-400" />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-neutral-200 rounded-2xl pl-10 pr-4 py-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="to-btn sm:col-span-3 relative overflow-hidden bg-black text-white rounded-2xl px-5 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-800 active:scale-[.98] disabled:opacity-70 transition-all duration-300 cursor-pointer"
              >
                <span className="to-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent -translate-x-[130%]" />
                {isLoading ? (
                  <>
                    <Loader2 size={14} className="animate-spin text-amber-400" />
                    <span>Locating</span>
                  </>
                ) : (
                  <>
                    <span className="relative">Track</span>
                    <ArrowUpRight size={14} className="relative" />
                  </>
                )}
              </button>
            </div>
          </div>

          {sampleIds.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-neutral-400">
              <span>Sample IDs:</span>
              {sampleIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setOrderId(id);
                    runLookup(id);
                  }}
                  className="px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-mono text-[10px] transition-colors cursor-pointer"
                >
                  {id}
                </button>
              ))}
            </div>
          )}

          {error && (
            <p className="to-fade mt-4 text-xs text-amber-700 bg-amber-50 border border-amber-200/70 rounded-2xl px-4 py-2.5 inline-block">
              {error}
            </p>
          )}
        </form>
      </section>

      <main className="max-w-4xl mx-auto px-4 space-y-12">
        {/* 3. Result */}
        {order && (
          <div key={order.id} className="to-up space-y-6 pt-2">
            <div className="relative overflow-hidden bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-8 space-y-6">
              <span className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-amber-500 via-amber-400 to-neutral-900" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2.5 py-1 rounded-full">
                      <span className="to-pulse h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {order.status}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400">#{order.id}</span>
                  </div>
                  <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold pt-1">
                    {order.eta}
                  </h2>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5">
                  <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                    {order.carrier}
                  </span>
                  <button
                    onClick={copyTracking}
                    className="group inline-flex items-center gap-2 text-xs font-mono bg-white border border-neutral-200 hover:border-black px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                  >
                    <span>{order.trackingNumber}</span>
                    <Copy size={12} className="text-neutral-400 group-hover:text-amber-600 transition-colors" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                  {TRACK_ORDER_STATUS_STEPS.map((label) => (
                    <span key={label}>{label}</span>
                  ))}
                </div>
                <div className="h-1.5 w-full bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neutral-900 to-amber-500 rounded-full transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${order.progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 flex items-start gap-3">
                  <Clock size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">Placed On</p>
                    <p className="text-xs font-semibold text-neutral-900 mt-0.5">{order.placedOn}</p>
                  </div>
                </div>
                <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 flex items-start gap-3">
                  <MapPin size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">Destination</p>
                    <p className="text-xs font-semibold text-neutral-900 mt-0.5">{order.shippingTo}</p>
                  </div>
                </div>
                <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 flex items-start gap-3">
                  <ShieldCheck size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">Protection</p>
                    <p className="text-xs font-semibold text-neutral-900 mt-0.5">Insured Express</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold">Shipment Journey</h3>
                  <p className="text-xs text-neutral-500 font-light">Real-time updates from our dispatch center.</p>
                </div>

                <div className="relative pl-7 space-y-7">
                  <span className="absolute left-[11px] top-2 bottom-2 w-px bg-neutral-200" />
                  {order.timeline.map((step, idx) => (
                    <div key={step.title} className="relative to-up" style={{ animationDelay: `${idx * 0.08}s` }}>
                      <span
                        className={`absolute -left-7 top-0.5 h-6 w-6 rounded-full flex items-center justify-center border ${
                          step.active
                            ? "bg-amber-500 border-amber-500 text-white to-pulse"
                            : step.done
                            ? "bg-neutral-900 border-neutral-900 text-white"
                            : "bg-white border-neutral-300 text-neutral-300"
                        }`}
                      >
                        {step.done ? <CheckCircle2 size={13} /> : <Truck size={12} />}
                      </span>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4
                          className={`text-xs uppercase font-bold tracking-wider ${
                            step.done ? "text-neutral-900" : "text-neutral-400"
                          }`}
                        >
                          {step.title}
                        </h4>
                        <span className="text-[11px] font-mono text-neutral-400">{step.date}</span>
                      </div>
                      <p className="text-xs text-neutral-500 font-light leading-relaxed mt-1">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-7 space-y-5 h-fit">
                <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                  <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold">Order Summary</h3>
                  <span className="text-[11px] text-neutral-400">
                    {order.items.length} {order.items.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={`${item.name}-${item.variant}`} className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-neutral-900">{item.name}</p>
                        <p className="text-[11px] text-neutral-500 font-light mt-0.5">
                          {item.variant} • Qty {item.qty}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-neutral-900 shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-neutral-200 text-[11px] text-neutral-500 font-light leading-relaxed">
                  Need to update your delivery address or hold this package? Connect with our concierge below.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. Support Banner */}
        <Reveal>
          <div className="relative overflow-hidden bg-neutral-900 text-white rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-xl">
            <div className="to-blob pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />

            <div className="relative space-y-2 md:col-span-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400">
                {TRACK_SUPPORT_INFO.eyebrow}
              </span>
              <h4 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold">
                {TRACK_SUPPORT_INFO.title}
              </h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {TRACK_SUPPORT_INFO.description}
              </p>
            </div>

            <div className="relative flex flex-col gap-3">
              <a
                href={`mailto:${TRACK_SUPPORT_INFO.email}`}
                className="to-btn group relative overflow-hidden bg-white text-black px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-200 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 text-center no-underline"
              >
                <span className="to-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/60 to-transparent -translate-x-[130%]" />
                <Mail size={14} className="relative transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                <span className="relative">Email Concierge</span>
              </a>
              <a
                href={TRACK_SUPPORT_INFO.phoneHref}
                className="group border border-neutral-700 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-800 hover:border-amber-400/60 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 text-center no-underline"
              >
                <Phone size={14} className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                {TRACK_SUPPORT_INFO.phoneLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
