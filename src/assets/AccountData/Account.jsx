import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  User,
  ShoppingBag,
  Package,
  MapPin,
  LogOut,
  Trash2,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Mail,
  Phone,
} from "lucide-react";
import { DEMO_ACCOUNT_ORDERS, DEMO_SAVED_ADDRESSES } from "./AccountData.js";

const ACCOUNT_CSS = `
@keyframes ac-up   { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
@keyframes ac-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes ac-rule { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes ac-toast {
  0%   { opacity: 0; transform: translateY(24px) scale(.96) }
  8%   { opacity: 1; transform: translateY(0) scale(1) }
  90%  { opacity: 1; transform: translateY(0) scale(1) }
  100% { opacity: 0; transform: translateY(12px) scale(.98) }
}
@keyframes ac-progress { from { transform: scaleX(1) } to { transform: scaleX(0) } }
.ac-up   { animation: ac-up .7s cubic-bezier(.22,1,.36,1) both }
.ac-fade { animation: ac-fade .4s ease-out both }
.ac-rule { transform-origin: left; animation: ac-rule .9s cubic-bezier(.22,1,.36,1) both }
.ac-toast { animation: ac-toast 3s cubic-bezier(.22,1,.36,1) both }
.ac-progress { transform-origin: left; animation: ac-progress 3s linear both }
`;

export default function Account({
  user,
  cart = [],
  onRemoveFromCart,
  onBackToHome,
  onTrackOrder,
  onLogout,
  brand = "OFFGRID",
}) {
  const [activeTab, setActiveTab] = useState("profile"); // 'profile' | 'cart' | 'orders' | 'addresses'
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const triggerToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  };

  // Fallback demo data agar user object mein kuch missing ho
  const profile = {
    name: user?.name || "Demo Client",
    email: user?.email || "client@offgrid.studio",
    phone: user?.phone || "+91 98765 43210",
    provider: user?.provider || "google",
    memberSince: "December 2026",
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "cart", label: `My Bag (${cart.length})`, icon: ShoppingBag },
    { id: "orders", label: "Orders", icon: Package },
    { id: "addresses", label: "Addresses", icon: MapPin },
  ];

  const cartSubtotal = cart.reduce((sum, item) => {
    const price =
      typeof item.price === "number"
        ? item.price
        : Number(String(item.price || 0).replace(/[^\d.]/g, ""));
    return sum + price * (item.qty || 1);
  }, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-['Inter',sans-serif] pb-16">
      <style>{ACCOUNT_CSS}</style>

      {/* Toast */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="ac-toast fixed bottom-6 right-6 z-[2000] overflow-hidden bg-black text-white pl-6 pr-7 py-3.5 rounded-2xl shadow-2xl text-xs font-semibold tracking-wider uppercase flex items-center gap-2.5"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toast.msg}</span>
          <span className="ac-progress absolute left-0 bottom-0 h-[2px] w-full bg-amber-400" />
        </div>
      )}

      {/* 1. Header */}
      <div className="relative max-w-4xl mx-auto px-4 py-8 sm:py-12 flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="ac-fade group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-600 hover:text-black transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Store
        </button>

        <button
          onClick={() => {
            onLogout?.();
          }}
          className="ac-fade inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-amber-700 transition-colors cursor-pointer"
        >
          <LogOut size={14} />
          Sign Out
        </button>

        <span className="ac-rule absolute left-4 right-4 bottom-0 h-px bg-neutral-200" />
      </div>

      <main className="max-w-4xl mx-auto px-4 pt-8 space-y-8">
        {/* 2. User Summary Card */}
        <section className="ac-up bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-black text-white flex items-center justify-center font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold shrink-0">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold leading-none">
                  {profile.name}
                </h1>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider bg-white border border-neutral-200 px-2.5 py-0.5 rounded-full text-neutral-700">
                  <ShieldCheck size={11} className="text-amber-600" />
                  via {profile.provider}
                </span>
              </div>
              <p className="text-xs text-neutral-500">
                {profile.email} • Member since {profile.memberSince}
              </p>
            </div>
          </div>

          <div className="flex gap-3 text-center">
            <div className="bg-white border border-neutral-200 rounded-2xl px-4 py-2.5 min-w-[78px]">
              <p className="text-lg font-bold leading-tight">{cart.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">In Bag</p>
            </div>
            <div className="bg-white border border-neutral-200 rounded-2xl px-4 py-2.5 min-w-[78px]">
              <p className="text-lg font-bold leading-tight">{DEMO_ACCOUNT_ORDERS.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Orders</p>
            </div>
          </div>
        </section>

        {/* 3. Navigation Tabs */}
        <div className="ac-up flex gap-2 overflow-x-auto pb-1" style={{ animationDelay: ".1s" }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-black text-white shadow-sm"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-black"
                }`}
              >
                <Icon size={13} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 4. Tab Content */}
        <section key={activeTab} className="ac-up">
          {/* PROFILE / BIO DATA */}
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-1.5">
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                  Full Name
                </p>
                <p className="text-sm font-semibold text-neutral-900">{profile.name}</p>
              </div>
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-1.5">
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                  Login Method
                </p>
                <p className="text-sm font-semibold text-neutral-900 capitalize flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-amber-600" />
                  Signed in with {profile.provider}
                </p>
              </div>
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-1.5">
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
                  <Mail size={11} /> Email Address
                </p>
                <p className="text-sm font-semibold text-neutral-900">{profile.email}</p>
              </div>
              <div className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-1.5">
                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold flex items-center gap-1.5">
                  <Phone size={11} /> Mobile Number
                </p>
                <p className="text-sm font-semibold text-neutral-900">{profile.phone}</p>
              </div>
            </div>
          )}

          {/* CART ITEMS */}
          {activeTab === "cart" && (
            <div className="bg-white border border-neutral-200 rounded-3xl p-5 sm:p-7 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-10 space-y-3">
                  <ShoppingBag size={28} className="mx-auto text-neutral-300" />
                  <p className="text-sm font-semibold text-neutral-900">Your bag is empty</p>
                  <p className="text-xs text-neutral-500 font-light">
                    Add pieces from the {brand} store and they will appear here.
                  </p>
                  <button
                    onClick={onBackToHome}
                    className="mt-2 bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Explore Store
                  </button>
                </div>
              ) : (
                <>
                  <div className="divide-y divide-neutral-100">
                    {cart.map((item, idx) => (
                      <div
                        key={item.id ?? `${item.name}-${idx}`}
                        className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-14 w-14 rounded-xl object-cover bg-neutral-100 shrink-0"
                            />
                          ) : (
                            <div className="h-14 w-14 rounded-xl bg-neutral-100 flex items-center justify-center shrink-0">
                              <ShoppingBag size={18} className="text-neutral-400" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-neutral-500 font-light">
                              {item.size ? `Size ${item.size} • ` : ""}Qty {item.qty || 1}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs sm:text-sm font-semibold">{item.price}</span>
                          {onRemoveFromCart && (
                            <button
                              onClick={() => {
                                onRemoveFromCart(item.id ?? idx);
                                triggerToast("Removed from bag");
                              }}
                              aria-label="Remove item"
                              className="p-2 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                        Estimated Subtotal
                      </p>
                      <p className="text-lg font-bold">
                        ₹{cartSubtotal.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <button
                      onClick={() => triggerToast("Proceeding to checkout")}
                      className="bg-black text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              {DEMO_ACCOUNT_ORDERS.map((order) => (
                <div
                  key={order.id}
                  className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-black transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-neutral-900">
                        #{order.id}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          order.status === "Delivered"
                            ? "bg-neutral-100 text-neutral-700"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 font-light">
                      {order.date} • {order.itemsCount}{" "}
                      {order.itemsCount === 1 ? "item" : "items"} • {order.eta}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <span className="text-sm font-bold">{order.total}</span>
                    {onTrackOrder && (
                      <button
                        onClick={() => onTrackOrder(order.id)}
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:text-amber-600 transition-colors cursor-pointer"
                      >
                        Track <ArrowUpRight size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SAVED ADDRESSES */}
          {activeTab === "addresses" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DEMO_SAVED_ADDRESSES.map((addr) => (
                <div
                  key={addr.id}
                  className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                      {addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-neutral-900">{addr.name}</p>
                  <p className="text-xs text-neutral-500 font-light leading-relaxed">
                    {addr.line1}
                    <br />
                    {addr.city}
                    <br />
                    {addr.phone}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
