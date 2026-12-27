import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Globe,
  Truck,
  RotateCcw,
  ChevronDown,
  Mail,
  Phone,
  Sparkles,
  ShieldCheck,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import {
  SHIPPING_ZONES,
  RETURN_STEPS,
  SHIPPING_POLICIES,
  SHIPPING_SUPPORT_INFO,
} from "./ShippingReturnsData.js";

/* ───────────── Animations (pure CSS, koi extra package nahi) ───────────── */
const SR_CSS = `
@keyframes sr-up   { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
@keyframes sr-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes sr-rule { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes sr-toast {
  0%   { opacity: 0; transform: translateY(24px) scale(.96) }
  8%   { opacity: 1; transform: translateY(0) scale(1) }
  90%  { opacity: 1; transform: translateY(0) scale(1) }
  100% { opacity: 0; transform: translateY(12px) scale(.98) }
}
@keyframes sr-progress { from { transform: scaleX(1) } to { transform: scaleX(0) } }
@keyframes sr-drift { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(-40px,20px) scale(1.2) } }
@keyframes sr-sheen { from { transform: translateX(-130%) } to { transform: translateX(130%) } }
@keyframes sr-pulse { 0% { box-shadow: 0 0 0 0 rgba(217,119,6,.45) } 100% { box-shadow: 0 0 0 10px rgba(217,119,6,0) } }

.sr-up   { animation: sr-up .8s cubic-bezier(.22,1,.36,1) both }
.sr-fade { animation: sr-fade .5s ease-out both }
.sr-rule { transform-origin: left; animation: sr-rule 1s cubic-bezier(.22,1,.36,1) both }
.sr-toast { animation: sr-toast 3s cubic-bezier(.22,1,.36,1) both }
.sr-progress { transform-origin: left; animation: sr-progress 3s linear both }
.sr-blob { animation: sr-drift 16s ease-in-out infinite }
.sr-pulse { animation: sr-pulse 2s ease-out infinite }
.sr-btn:hover .sr-sheen { animation: sr-sheen .9s ease-out }

.sr-reveal { opacity: 0; transform: translateY(28px); transition: opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1) }
.sr-reveal.sr-in { opacity: 1; transform: translateY(0) }

@media (prefers-reduced-motion: reduce) {
  .sr-up, .sr-fade, .sr-rule, .sr-toast, .sr-progress, .sr-blob, .sr-pulse, .sr-btn:hover .sr-sheen { animation: none !important }
  .sr-reveal { opacity: 1; transform: none; transition: none }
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
      className={`sr-reveal ${seen ? "sr-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default function Shipping({ onBackToHome, brand = "OFFGRID" }) {
  const [activeTab, setActiveTab] = useState("shipping"); // "shipping" | "returns"
  const [openPolicy, setOpenPolicy] = useState("customs");
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const triggerToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-['Inter',sans-serif] selection:bg-neutral-200 selection:text-black pb-16">
      <style>{SR_CSS}</style>

      {/* Toast */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="sr-toast fixed bottom-6 right-6 z-[2000] overflow-hidden bg-black text-white pl-6 pr-7 py-3.5 rounded-2xl shadow-2xl text-xs font-semibold tracking-wider uppercase flex items-center gap-2.5"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toast.msg}</span>
          <span className="sr-progress absolute left-0 bottom-0 h-[2px] w-full bg-amber-400" />
        </div>
      )}

      {/* 1. Header */}
      <div className="relative max-w-4xl mx-auto px-4 py-8 sm:py-12 flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="sr-fade group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-600 hover:text-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Store
        </button>
        <span
          className="sr-fade text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-semibold"
          style={{ animationDelay: ".15s" }}
        >
          {brand} Logistics
        </span>
        <span
          className="sr-rule absolute left-4 right-4 bottom-0 h-px bg-neutral-200"
          style={{ animationDelay: ".2s" }}
        />
      </div>

      {/* 2. Hero */}
      <section className="relative max-w-4xl mx-auto px-4 pt-10 pb-8 text-center space-y-3">
        <div className="sr-blob pointer-events-none absolute left-1/2 top-0 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-200/40 blur-3xl" />

        <div
          className="sr-up relative inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase bg-neutral-100 px-3 py-1 rounded-full text-neutral-700"
          style={{ animationDelay: ".25s" }}
        >
          <span className="sr-pulse h-1.5 w-1.5 rounded-full bg-amber-600" />
          <Globe size={12} className="text-amber-600" /> Worldwide Express Dispatch
        </div>

        <h1
          className="sr-up relative font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl font-bold tracking-tight"
          style={{ animationDelay: ".38s" }}
        >
          Global Shipping &amp; Returns
        </h1>

        <p
          className="sr-up relative text-xs sm:text-sm text-neutral-500 max-w-lg mx-auto font-light leading-relaxed"
          style={{ animationDelay: ".5s" }}
        >
          Insured door-to-door delivery from our New Delhi atelier to over 60 countries, paired with effortless 14-day returns.
        </p>

        {/* Pill Switcher */}
        <div className="sr-up relative flex justify-center pt-5" style={{ animationDelay: ".62s" }}>
          <div className="inline-flex bg-neutral-100 p-1 rounded-full border border-neutral-200">
            <button
              type="button"
              onClick={() => setActiveTab("shipping")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "shipping"
                  ? "bg-black text-white shadow-sm"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              <Truck size={13} />
              Shipping Zones
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("returns")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "returns"
                  ? "bg-black text-white shadow-sm"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              <RotateCcw size={13} />
              Returns Process
            </button>
          </div>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-4 space-y-12">
        {/* 3. Dynamic Tab Section */}
        {activeTab === "shipping" ? (
          <div key="shipping" className="sr-up grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {SHIPPING_ZONES.map((zone, idx) => (
              <div
                key={zone.region}
                className="group relative bg-neutral-50 border border-neutral-200 rounded-2xl p-6 space-y-3 overflow-hidden hover:border-black hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ animationDelay: `${idx * 0.06}s` }}
              >
                <span className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-amber-500 to-amber-300 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-bold text-neutral-900">
                      {zone.region}
                    </h3>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      {zone.method}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-neutral-400 transition-all duration-500 group-hover:text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white border border-neutral-200 px-3 py-1 rounded-full text-neutral-800">
                    <Clock size={12} className="text-amber-600" />
                    {zone.timeline}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white border border-neutral-200 px-3 py-1 rounded-full text-neutral-800">
                    <ShieldCheck size={12} className="text-amber-600" />
                    {zone.fee}
                  </span>
                </div>

                <p className="text-xs text-neutral-500 font-light leading-relaxed">{zone.note}</p>
              </div>
            ))}
          </div>
        ) : (
          <div key="returns" className="sr-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {RETURN_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="group relative bg-neutral-50 border border-neutral-200 rounded-2xl p-5 space-y-2.5 overflow-hidden hover:border-black hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ animationDelay: `${idx * 0.06}s` }}
              >
                <span className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-amber-500 to-amber-300 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="font-mono text-[11px] font-bold tracking-widest text-amber-600">
                  STEP {item.step}
                </span>
                <h4 className="text-xs uppercase font-bold tracking-wider text-neutral-900">
                  {item.title}
                </h4>
                <p className="text-[11px] text-neutral-500 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Quick Action Strip */}
        <Reveal>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-neutral-50 border border-neutral-200 rounded-2xl px-6 py-4">
            <div className="text-center sm:text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                14-Day Complimentary Return Window
              </p>
              <p className="text-[11px] text-neutral-500 font-light">
                Every parcel is fully insured from dispatch until signature.
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerToast("Return request portal opened")}
              className="sr-btn relative overflow-hidden bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <span className="sr-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent -translate-x-[130%]" />
              <span className="relative">Initiate Return</span>
            </button>
          </div>
        </Reveal>

        {/* 4. Policy Accordion */}
        <div className="space-y-6 pt-4">
          <Reveal>
            <div className="relative pb-4">
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold">
                Policies &amp; Guidelines
              </h3>
              <p className="text-xs text-neutral-500 font-light">
                Everything you need to know about duties, packaging, and exchanges.
              </p>
              <span className="absolute left-0 bottom-0 h-px w-full bg-neutral-200" />
            </div>
          </Reveal>

          <div className="space-y-3">
            {SHIPPING_POLICIES.map((policy, idx) => {
              const isOpen = openPolicy === policy.id;
              return (
                <div
                  key={policy.id}
                  className={`sr-up relative border rounded-2xl overflow-hidden transition-all duration-500 ${
                    isOpen
                      ? "border-neutral-900 bg-white shadow-[0_14px_40px_-20px_rgba(0,0,0,0.35)]"
                      : "border-neutral-200 bg-neutral-50/50 hover:border-neutral-400"
                  }`}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-amber-500 transition-transform duration-500 ${
                      isOpen ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <button
                    onClick={() => setOpenPolicy(isOpen ? null : policy.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-neutral-900 hover:bg-neutral-100/70 transition-colors cursor-pointer"
                  >
                    <span>{policy.title}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180 text-amber-600" : "text-neutral-500"
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-4 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed border-t border-neutral-200/60 pt-3">
                        {policy.content}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. Support Banner */}
        <Reveal>
          <div className="relative overflow-hidden bg-neutral-900 text-white rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-xl">
            <div className="sr-blob pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />

            <div className="relative space-y-2 md:col-span-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400">
                {SHIPPING_SUPPORT_INFO.eyebrow}
              </span>
              <h4 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold">
                {SHIPPING_SUPPORT_INFO.title}
              </h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {SHIPPING_SUPPORT_INFO.description}
              </p>
            </div>

            <div className="relative flex flex-col gap-3">
              <a
                href={`mailto:${SHIPPING_SUPPORT_INFO.email}`}
                className="sr-btn group relative overflow-hidden bg-white text-black px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-200 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 text-center no-underline"
              >
                <span className="sr-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/60 to-transparent -translate-x-[130%]" />
                <Mail size={14} className="relative transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                <span className="relative">Email Concierge</span>
              </a>
              <a
                href={SHIPPING_SUPPORT_INFO.phoneHref}
                className="group border border-neutral-700 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-neutral-800 hover:border-amber-400/60 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 text-center no-underline"
              >
                <Phone size={14} className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                {SHIPPING_SUPPORT_INFO.phoneLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </main>
    </div>
  );
}
