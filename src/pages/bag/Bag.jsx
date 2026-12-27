import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  X,
  Search,
  Heart,
  Eye,
  Filter,
  Check,
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCw,
  Sparkles,
  SlidersHorizontal,
} from "lucide-react";

// Mock Data for Luxury Bags Collection
const BAG_CATEGORIES = [
  "All",
  "Tote Bags",
  "Crossbody",
  "Shoulder Bags",
  "Clutches",
  "Travel & Duffle",
  "Mini & Micro",
];

const BAG_PRODUCTS = [
  {
    id: 101,
    name: "Monogram Structured Leather Tote",
    category: "Tote Bags",
    price: 1850,
    oldPrice: 2100,
    tag: "Iconic",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    hoverImage:
      "https://images.unsplash.com/photo-1590870880863-9a1e5a1e9c35?auto=format&fit=crop&q=80&w=800",
    colors: ["#1C1917", "#D4A373", "#78716C"],
    material: "Calfskin Leather",
    description:
      "Handcrafted from full-grain calfskin with brushed gold hardware and a spacious suede interior.",
  },
  {
    id: 102,
    name: "Architectural Crossbody Bag",
    category: "Crossbody",
    price: 1420,
    tag: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
    hoverImage:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=800",
    colors: ["#09090B", "#A3A3A3"],
    material: "Smooth Nappa",
    description:
      "Sleek geometric design featuring an adjustable leather strap and magnetic flap closure.",
  },
  {
    id: 103,
    name: "Vintage Gold-Chain Shoulder Bag",
    category: "Shoulder Bags",
    price: 1680,
    oldPrice: 1950,
    tag: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800",
    hoverImage:
      "https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&q=80&w=800",
    colors: ["#111827", "#9A3412"],
    material: "Quilted Lambskin",
    description:
      "Classic quilted texture embellished with signature gold-finish chain link straps.",
  },
  {
    id: 104,
    name: "Minimalist Evening Envelope Clutch",
    category: "Clutches",
    price: 890,
    tag: "Essential",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=800",
    hoverImage:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    colors: ["#000000", "#E5E5E5", "#D4AF37"],
    material: "Satin & Metallic Finish",
    description:
      "Ultra-slim silhouette designed to complement high-fashion evening wear seamlessly.",
  },
  {
    id: 105,
    name: "Heritage Weekend Duffle",
    category: "Travel & Duffle",
    price: 2450,
    tag: "Limited Edition",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800",
    hoverImage:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
    colors: ["#44403C", "#1C1917"],
    material: "Canvas & Calfskin Trim",
    description:
      "Cabin-sized luxury travel bag with reinforced corners and detachable shoulder strap.",
  },
  {
    id: 106,
    name: "Micro Sculpted Bucket Bag",
    category: "Mini & Micro",
    price: 980,
    tag: "Trending",
    image:
      "https://images.unsplash.com/photo-1614179689702-355944cd0918?auto=format&fit=crop&q=80&w=800",
    hoverImage:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800",
    colors: ["#0F172A", "#64748B", "#F59E0B"],
    material: "Italian Pebble Leather",
    description:
      "Chic compact statement piece crafted with hand-painted edges and drawstring closure.",
  },
];

export default function BagsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [sortBy, setSortBy] = useState("featured");

  // Filter products by search and category
  const filteredProducts = BAG_PRODUCTS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0; // featured default
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const totalCartPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#FBFBFB] text-neutral-900 font-['Inter',sans-serif]">
      {/* Top Banner */}
      <div className="bg-black text-white text-[11px] font-semibold uppercase tracking-[0.25em] py-2.5 px-4 text-center">
        Complementary Worldwide Express Delivery & Luxury Gift Packaging
      </div>

      {/* Main Header / Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-neutral-200/80 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="font-['Cormorant_Garamond',serif] text-2xl font-bold tracking-[0.2em] uppercase"
          >
            Maison Atelier
          </a>
          <span className="hidden md:inline-block text-xs uppercase tracking-widest text-neutral-400 font-medium border-l border-neutral-300 pl-8">
            The Bags Atelier
          </span>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block w-64">
            <input
              type="text"
              placeholder="Search bags, leather…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-100 text-xs py-2.5 pl-9 pr-4 rounded-full outline-none focus:ring-1 focus:ring-black transition-all"
            />
            <Search
              className="absolute left-3 top-2.5 text-neutral-400"
              size={14}
            />
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 rounded-full hover:bg-neutral-100 transition-colors cursor-pointer"
            aria-label="Shopping Bag"
          >
            <ShoppingBag size={20} />
            {cart.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[420px] bg-neutral-950 text-white flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center filter grayscale"></div>
        <div className="relative z-10 text-center max-w-2xl space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] text-neutral-300 font-semibold block">
            Crafted Perfection
          </span>
          <h1 className="text-5xl lg:text-7xl font-['Cormorant_Garamond',serif] font-bold tracking-tight leading-none">
            The Leather Bag Collection
          </h1>
          <p className="text-sm text-neutral-300 font-light max-w-md mx-auto leading-relaxed">
            Timeless silhouettes sculpted from Italian calfskin, engineered for
            modern elegance.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1500px] mx-auto px-6 lg:px-16 py-16 space-y-12">
        {/* Category Filter & Sorting Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-200 pb-6 gap-6">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {BAG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-black text-white shadow-sm"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <SlidersHorizontal size={16} className="text-neutral-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-semibold uppercase tracking-wider outline-none cursor-pointer border-b border-neutral-300 pb-1"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 text-neutral-400">
            <p className="text-lg font-['Cormorant_Garamond',serif]">
              No bags match your current search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              return (
                <div key={product.id} className="group relative space-y-4">
                  {/* Product Image Box */}
                  <div className="w-full h-[450px] bg-neutral-100 rounded-2xl overflow-hidden relative cursor-pointer">
                    {/* Primary Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-500"
                    />

                    {/* Secondary Image on Hover */}
                    <img
                      src={product.hoverImage}
                      alt={product.name}
                      className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />

                    {/* Tag Badge */}
                    {product.tag && (
                      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-black text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-sm">
                        {product.tag}
                      </span>
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 backdrop-blur-md text-neutral-800 hover:text-red-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <Heart
                        size={16}
                        fill={isWishlisted ? "#ef4444" : "none"}
                        stroke={isWishlisted ? "#ef4444" : "currentColor"}
                      />
                    </button>

                    {/* Quick Action Overlay */}
                    <div className="absolute inset-x-4 bottom-4 flex gap-2 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="flex-1 bg-white/90 backdrop-blur-md text-black py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                      >
                        <Eye size={14} /> Quick View
                      </button>
                      <button
                        onClick={() => addToCart(product)}
                        className="flex-1 bg-black text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                      >
                        <ShoppingBag size={14} /> Add to Bag
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex justify-between items-start pt-1">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                        {product.category} • {product.material}
                      </span>
                      <h3 className="font-['Cormorant_Garamond',serif] text-xl font-bold tracking-tight text-neutral-900 mt-0.5">
                        {product.name}
                      </h3>

                      {/* Color Options */}
                      <div className="flex items-center gap-1.5 mt-2">
                        {product.colors.map((hex, idx) => (
                          <span
                            key={idx}
                            className="w-3 h-3 rounded-full border border-neutral-300"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-bold tracking-wide">
                        ${product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs text-neutral-400 line-through block mt-0.5">
                          ${product.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-neutral-200 pt-16 mt-20">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-neutral-50">
            <ShieldCheck size={24} className="text-neutral-700 shrink-0" />
            <div>
              <h4 className="font-semibold text-sm">Authenticity Guaranteed</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Every leather bag includes a verified digital NFC certificate of
                origin.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-neutral-50">
            <Truck size={24} className="text-neutral-700 shrink-0" />
            <div>
              <h4 className="font-semibold text-sm">Complimentary Shipping</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Express global shipping with signature gift wrap included on all
                orders.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-neutral-50">
            <RefreshCw size={24} className="text-neutral-700 shrink-0" />
            <div>
              <h4 className="font-semibold text-sm">30-Day Atelier Returns</h4>
              <p className="text-xs text-neutral-500 mt-1">
                Hassle-free worldwide returns and exchanges handled directly by
                our concierge.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs transition-opacity">
          <div className="h-full w-full sm:w-[440px] bg-white text-neutral-900 shadow-2xl flex flex-col justify-between p-6 sm:p-8">
            <div className="flex justify-between items-center pb-4 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <h3 className="font-['Cormorant_Garamond',serif] text-xl font-bold">
                  Shopping Bag
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-neutral-100 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 my-6 space-y-4 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-neutral-400 text-xs uppercase tracking-wider">
                  Your bag is empty.
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 items-center border-b border-neutral-100 pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-xl bg-neutral-100"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-xs">{item.name}</h4>
                      <p className="text-xs text-neutral-500 mt-1">
                        ${item.price} × {item.quantity}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-neutral-400 hover:text-red-600 text-xs font-semibold cursor-pointer p-2"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            <div className="border-t border-neutral-200 pt-4 space-y-4">
              <div className="flex justify-between text-sm font-bold">
                <span>Subtotal</span>
                <span>${totalCartPrice}</span>
              </div>
              <button
                onClick={() => alert("Proceeding to luxury checkout...")}
                className="w-full bg-black text-white py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all cursor-pointer shadow-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative overflow-hidden flex flex-col sm:flex-row gap-6 shadow-2xl">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 cursor-pointer"
            >
              <X size={18} />
            </button>
            <div className="w-full sm:w-1/2 h-[320px] sm:h-auto rounded-2xl overflow-hidden bg-neutral-100">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full sm:w-1/2 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">
                  {quickViewProduct.category}
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-bold mt-1">
                  {quickViewProduct.name}
                </h3>
                <p className="text-lg font-semibold mt-2">
                  ${quickViewProduct.price}
                </p>
                <p className="text-xs text-neutral-500 mt-3 leading-relaxed">
                  {quickViewProduct.description}
                </p>
              </div>

              <button
                onClick={() => {
                  addToCart(quickViewProduct);
                  setQuickViewProduct(null);
                }}
                className="w-full bg-black text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
