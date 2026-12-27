import React, { useState, useEffect } from "react";
import { Plus, ShoppingBag, User, Search, Menu, X } from "lucide-react";
import MenuPage from "./Menu.jsx";
import ContactPage from "./Contact.jsx";
import CartDrawer from "./CartDrawer.jsx";
import AuthModal from "../../assets/user/AuthModal.jsx";
import AccountPage from "../../assets/AccountData/Account.jsx"; // Apna sahi path check kar lena

export function GlassButton({
  icon: IconComponent,
  children,
  pill,
  className = "",
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center gap-1.5 sm:gap-2 bg-transparent border-0 text-inherit cursor-pointer font-['Inter',sans-serif] font-semibold text-[11px] sm:text-xs uppercase tracking-wider px-2.5 sm:px-3.5 py-2 rounded-full transition-all duration-300 hover:bg-white/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-current ${
        pill
          ? "bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-4 sm:px-5 py-2"
          : ""
      } ${className}`}
      {...props}
    >
      {IconComponent && (
        <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.8]" />
      )}
      {children && <span className="hidden md:inline">{children}</span>}
    </button>
  );
}

export function GlassInput(props) {
  return (
    <input
      className="w-full px-4 sm:px-5 py-3 rounded-xl sm:rounded-2xl font-medium text-xs sm:text-sm font-['Inter',sans-serif] bg-white/10 border border-white/20 text-inherit placeholder:text-inherit/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
      {...props}
    />
  );
}

export default function GlassNav({
  brand = "OFFGRID",
  cartItems = [],
  cartCount = 0,
  wishlistCount = 0,
  onOpenCart,
  handleRemoveCartItem,
  onTrackOrder, // Optional: agar parent mein Track Order page hai
}) {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartCount =
    cartCount > 0
      ? cartCount
      : cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  // User icon click: logged in -> AccountPage, warna -> AuthModal
  const handleUserClick = () => {
    if (currentUser) {
      setIsAccountOpen(true);
    } else {
      setIsUserPanelOpen(true);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-white backdrop-blur-xl py-2 shadow-lg text-neutral-900"
            : "bg-gradient-to-b from-black/60 via-black/20 to-transparent py-3 sm:py-6 text-white"
        }`}
      >
        <div className="max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-10 flex justify-between items-center">
          {/* Left: Contact Button */}
          <div className="flex items-center">
            <GlassButton icon={Plus} onClick={() => setIsContactOpen(true)}>
              Contact Us
            </GlassButton>
          </div>

          {/* Center: Brand Logo */}
          <a
            href="/"
            className="font-['Cormorant_Garamond',serif] font-bold text-xl sm:text-2xl lg:text-3xl tracking-[0.2em] sm:tracking-[0.25em] uppercase text-current no-underline text-center absolute left-1/2 -translate-x-1/2"
          >
            {brand}
          </a>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-3">
            <GlassButton
              icon={ShoppingBag}
              className="relative cursor-pointer p-2 sm:px-3.5 sm:py-2.5"
              onClick={onOpenCart ? onOpenCart : () => setIsCartOpen(true)}
              aria-label="Cart"
            >
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold grid place-items-center">
                  {totalCartCount}
                </span>
              )}
            </GlassButton>

            {/* User / Account Button */}
            <GlassButton
              icon={User}
              className="relative cursor-pointer p-2 sm:px-3.5 sm:py-2.5"
              onClick={handleUserClick}
              aria-label="Account"
            >
              {currentUser && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white/80" />
              )}
            </GlassButton>

            <GlassButton
              icon={Search}
              className="p-2 sm:px-3.5 sm:py-2.5"
              aria-label="Search"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setIsMenuOpen(false);
              }}
            />

            <button
              onClick={() => {
                setIsMenuOpen(true);
                setSearchOpen(false);
              }}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-full transition-all group focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              <span className="text-[11px] sm:text-xs font-['Inter',sans-serif] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] group-hover:tracking-[0.32em] transition-all duration-300 hidden sm:inline">
                Menu
              </span>
              <Menu
                size={18}
                className="sm:w-5 sm:h-5 transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[1001] bg-black/25 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white border border-neutral-200 rounded-2xl shadow-xl p-3 sm:p-4 text-neutral-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative flex-1 flex items-center">
                <Search
                  size={16}
                  className="absolute left-3.5 text-neutral-400 pointer-events-none"
                />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search collections, products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-100 rounded-xl pl-10 pr-9 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-black focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 p-1 rounded-full text-neutral-400 hover:text-black transition-colors cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="px-2.5 py-2 text-xs font-medium text-neutral-600 hover:text-black transition-colors shrink-0 cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {searchQuery.trim() && (
              <div className="mt-3 pt-3 border-t border-neutral-100 px-1 flex items-center justify-between text-xs text-neutral-500">
                <span className="truncate">
                  Searching for{" "}
                  <strong className="text-neutral-900">"{searchQuery}"</strong>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 shrink-0 ml-2">
                  Live
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fullscreen Account Page Overlay */}
      {isAccountOpen && currentUser && (
        <div className="fixed inset-0 z-[2500] overflow-y-auto bg-white">
          <AccountPage
            user={currentUser}
            cart={cartItems}
            brand={brand}
            onRemoveFromCart={handleRemoveCartItem}
            onBackToHome={() => setIsAccountOpen(false)}
            onTrackOrder={(orderId) => {
              setIsAccountOpen(false);
              onTrackOrder?.(orderId);
            }}
            onLogout={() => {
              setCurrentUser(null);
              setIsAccountOpen(false);
            }}
          />
        </div>
      )}

      {/* External Pages & Modals Integration */}
      <MenuPage isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <ContactPage
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveCartItem}
      />
      <AuthModal
        isOpen={isUserPanelOpen}
        onClose={() => setIsUserPanelOpen(false)}
        wishlistCount={wishlistCount}
        brand={brand}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          setIsUserPanelOpen(false);
          setIsAccountOpen(true);
        }}
      />
    </>
  );
}
