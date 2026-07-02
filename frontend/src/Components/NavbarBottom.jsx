import React, { useState } from "react";
import { Menu, X, ChevronDown, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";

// --- Data ---
const chairData = [
  {
    items: [
      { id: 1, name: "VS 901", img: "/Products/VS901/VS-9011.webp" },
      { id: 2, name: "VS 989", img: "/Products/Vs-989/main.jpg" },
      { id: 3, name: "VS 987", img: "/Products/Vs-987/main.png" },
      {
        id: 4,
        name: "VS 14",
        img: "/Products/Vs-14/main.png",
      },
      {
        id: 5,
        name: "Vs 372",
        img: "https://www.spinejadex.com/wp-content/uploads/2025/10/Vs-3721.webp",
      },
     {
        id: 6,
        name: "VS 710",
        img: "https://www.spinejadex.com/wp-content/uploads/2025/10/Vs-7101.webp",
      },
    ],
  },
  {
    items: [
      {
        id: 7,
        name: "VS 19",
        img: "/Products/Vs-19/main.png",
      },
      {
        id: 8,
        name: "VS 550",
        img: "/Products/Vs-550/main.png",
      },
      {
        id: 9,
        name: "VS 600 ",
        img: "https://www.spinejadex.com/wp-content/uploads/2025/10/v6001.webp",
      },
      {
        id: 10,
        name: "4D Soft Power Movement",
        img: "https://www.spinejadex.com/wp-content/uploads/2025/10/4D-Soft-Power-Movement1.webp",
      },
      {
        id: 11,
        name: "Ceratonic Massage Mat",
        img: "https://www.spinejadex.com/wp-content/uploads/2025/11/Ceratonic-Massage-Mat-Ceratonic-Mat-Size-80X190-Cm-Stones.webp",
      },
      {
        id: 12,
        name: "Jade & Tourmaline Heating Mat",
        img: "https://www.spinejadex.com/wp-content/uploads/2025/11/masage-bed.webp",
      },
    ],
  },
];

const footData = [
  {
    category: "Foot Care Series",
    items: [
      {
        id: 101,
        name: "C-20",
        img: "/Products/Leg-massager/c20/main.jpeg",
      },
      {
        id: 102,
        name: "Vibration Plate",
        img: "/Products/Leg-massager/vibration/main.png",
      },
      {
        id: 103,
        name: "Knee Warmer",
        img: "https://placehold.co/200x200/222/fff?text=Knee+Warmer",
      },
    ],
  },
];

const massagerData = [
  {
    category: "Portable Massagers",
    items: [
      {
        id: 201,
        name: "Neck Massager",
        img: "https://placehold.co/200x200/222/fff?text=Neck+Massager",
      },
      {
        id: 202,
        name: "Gun Massager",
        img: "https://placehold.co/200x200/222/fff?text=Gun+Massager",
      },
      {
        id: 203,
        name: "Back Cushion",
        img: "https://placehold.co/200x200/222/fff?text=Back+Cushion",
      },
    ],
  },
];

const NavbarBottom = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Check if current route is Home
  const isHome = location.pathname === "/";

  // Helper function to create URL from name (V 600 -> v-600)
  const formatSlug = (name) =>
    name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");

  const getActiveMenuData = () => {
    switch (activeMenu) {
      case "massage-chair":
        return chairData;
      case "foot-massager":
        return footData;
      case "massager":
        return massagerData;
      default:
        return [];
    }
  };

  const currentData = getActiveMenuData();

  // Dynamic Styles based on Route
  const navTextColor = isHome ? "text-gray-300" : "text-gray-900";
  const hoverColor = isHome ? "hover:text-white" : "";
  const activeLinkStyle = isHome
    ? "text-white border-white"
    : "text-gray-900 border-gray-900";
  const iconColor = isHome ? "text-white" : "text-gray-900";
  const logoSrc = "/logo.png"; // Assuming same logo for now, or use distinct one if needed

  return (
    <nav
      className={`absolute top-0 left-0 w-full mt-5 z-50 text-sm font-medium tracking-wide transition-colors duration-300 ${navTextColor}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* --- Top Bar Container --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Links (Desktop) */}
          <div className="hidden lg:flex items-center px-10 space-x-8">
            <div
              className="relative group h-full flex items-center"
              onMouseEnter={() => setActiveMenu("massage-chair")}
            >
              <button
                className={`flex items-center text-xs transition-colors uppercase ${hoverColor} ${
                  activeMenu === "massage-chair"
                    ? `${activeLinkStyle} border-b-2`
                    : ""
                }`}
              >
                Massage Chair <ChevronDown className="ml-1 w-4 h-4" />
              </button>
            </div>

            <div
              className="relative group h-full flex items-center"
              onMouseEnter={() => setActiveMenu("foot-massager")}
            >
              <button
                className={`flex items-center text-xs transition-colors uppercase ${hoverColor} ${
                  activeMenu === "foot-massager"
                    ? `${activeLinkStyle} border-b-2`
                    : ""
                }`}
              >
                Foot Massagers <ChevronDown className="ml-1 w-4 h-4" />
              </button>
            </div>

            <div
              className="relative group h-full flex items-center"
              onMouseEnter={() => setActiveMenu("massager")}
            >
              <button
                className={`flex items-center text-xs transition-colors uppercase ${hoverColor} ${
                  activeMenu === "massager"
                    ? `${activeLinkStyle} border-b-2`
                    : ""
                }`}
              >
                Massager <ChevronDown className="ml-1 w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Logo */}
          <div className="flex-shrink-0 flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
            <a href="/">
              <img
                className="w-32 h-6 object-contain"
                src={logoSrc}
                alt="LOGO"
              />
            </a>
          </div>

          {/* Right Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="/about"
              className={`text-xs transition-colors uppercase ${hoverColor}`}
            >
              About Us
            </a>
            <a
              href="/blog"
              className={`text-xs transition-colors uppercase ${hoverColor}`}
            >
              Blog
            </a>
            <a
              href="/contact"
              className={`text-xs transition-colors uppercase ${hoverColor}`}
            >
              Contact Us
            </a>

            {/* --- CART ICON WITH BADGE --- */}
            <div
              className={`relative cursor-pointer transition-colors hover:text-yellow-400 ${iconColor}`}
              onClick={() => navigate("/cart")}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-md">
                  {cartCount}
                </span>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            {/* Cart Icon for Mobile */}
            <div
              className={`relative cursor-pointer ${iconColor}`}
              onClick={() => navigate("/cart")}
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${
                isHome ? "text-gray-300 hover:text-white" : "text-gray-900"
              }`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MEGA MENU DROPDOWN --- */}
      <div
        className={`absolute left-0 w-full bg-[#15161c]/95 backdrop-blur-md border-t border-gray-800 shadow-2xl transition-all duration-500 ease-in-out overflow-hidden z-40 ${
          activeMenu
            ? "max-h-[700px] opacity-100 py-10"
            : "max-h-0 opacity-0 py-0"
        }`}
        onMouseEnter={() => setActiveMenu(activeMenu)}
      >
        <div className="max-w-7xl mx-auto px-4">
          {currentData.map((brand, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row items-start mb-8 border-b border-gray-800 last:border-0 pb-6 last:pb-0"
            >
              <div className="w-full md:w-5/6 flex flex-wrap gap-8 justify-start">
                {brand.items.map((item) => (
                  <a
                    key={item.id}
                    href={`/products/${formatSlug(item.name)}`}
                    className="group cursor-pointer text-center w-24 block"
                  >
                    {/* Background Vahi Rakha Hai (bg-gray-800) */}
                    <div className="w-24 h-24 mb-3 overflow-hidden flex items-center justify-center relative drop-shadow-lg group-hover:shadow-indigo-500/20 transition-all duration-300">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      />
                    </div>
                    <p className="text-gray-500 text-[10px] sm:text-xs font-semibold group-hover:text-white transition-colors duration-300">
                      {item.name}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MOBILE MENU --- */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0f1016] absolute top-20 left-0 w-full border-t border-gray-800 shadow-lg z-50">
          <div className="px-4 pt-2 pb-8 space-y-2">
            <a
              href="/products/massage-chairs"
              className="block px-3 py-3 text-base font-medium text-white bg-gray-900 rounded-md"
            >
              Massage Chairs
            </a>
            <a
              href="/products/foot-massagers"
              className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
            >
              Foot Massagers
            </a>
            <a
              href="/products/massagers"
              className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
            >
              Massager
            </a>
            <a
              href="/about"
              className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
            >
              About Us
            </a>
            <a
              href="/contact"
              className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarBottom;
