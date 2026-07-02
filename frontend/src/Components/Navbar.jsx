import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

// --- Data Structures (Matches NavbarBottom) ---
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
        name: "VS 444",
        img: "/Products/Vs-444/main2.png",
      },
    ],
  },
  {
    items: [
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
      {
        id: 7,
        name: "VS 19",
        img: "/Products/Vs-19/main.png",
      },
      // {
      //   id: 8,
      //   name: "VS 550",
      //   img: "/Products/Vs-550/main.png",
      // },
      {
        id: 8,
        name: "VS 984 ",
        img: "/Products/Vs-984/main.png",
      },
      // {
      //   id: 10,
      //   name: "4D Soft Power Movement",
      //   img: "https://www.spinejadex.com/wp-content/uploads/2025/10/4D-Soft-Power-Movement1.webp",
      // },
      // {
      //   id: 11,
      //   name: "Ceratonic Massage Mat",
      //   img: "https://www.spinejadex.com/wp-content/uploads/2025/11/Ceratonic-Massage-Mat-Ceratonic-Mat-Size-80X190-Cm-Stones.webp",
      // },
      // {
      //   id: 12,
      //   name: "Jade & Tourmaline Heating Mat",
      //   img: "https://www.spinejadex.com/wp-content/uploads/2025/11/masage-bed.webp",
      // },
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
        img: "/Products/Leg-massager/c20/main.jpg",
      },
      {
        id: 102,
        name: "Vibration Plate",
        img: "/Products/Leg-massager/vibration/main.png",
      },
      {
        id: 103,
        name: "crazy fit",
        img: "/Products/Leg-massager/crazyfit/main.JPG",
      },
      {
        id: 104,
        name: "Foot Massager",
        img: "/Products/Leg-massager/footmassager/main.jpg",
      },
      {
        id: 105,
        name: "Leg & Calf Massager",
        img: "/Products/Leg-massager/calfmassager/main.jpg",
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
        name: "Eye Massager",
        img: "/Products/massager/eyeMassager/main.JPG",
      },
      {
        id: 202,
        name: "Gun Massager",
        img: "/Products/massager/massageGun/main.JPG",
      },
      {
        id: 203,
        name: "Scalp Massager",
        img: "/Products/massager/scalpMassager/main.png",
      },
      {
        id: 204,
        name: "Back Cusion Massager",
        img: "/Products/massager/backcusion/main.png",
      },
      {
        id: 205,
        name: "Blood Circulation Machine",
        img: "/Products/massager/massagecusion/main.jpg",
      },
      {
        id: 206,
        name: "Cushion  Massager",
        img: "/Products/massager/circulation/main.jpg",
      },
    ],
  },
];

const topNavLinks = [
  { name: "FINANCE", href: "/finance" },
  { name: "SUPPORT", href: "/support" },
  // { name: "RAISE A TICKET", href: "/ticket" },
  { name: "RETURN POLICY", href: "/return-policy" },
  { name: "WARRANTY", href: "/warranty" },
  { name: "DEALERSHIP", href: "/dealership" },
  { name: "LOGIN", href: "/login" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState(null);

  const { cartCount } = useCart();
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine if we are on a page that supports transparent navbar (Home or Products)
  const isHome = location.pathname === "/";
  const isProductPage = location.pathname.startsWith("/products/");
  const isTransparentPage = isHome || isProductPage;

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Styling Logic
  // If scrolled or NOT a transparent page -> White Background, Dark Text
  // If Top of Page AND Transparent Page -> Transparent Background, Light Text
  const isLightMode = !scrolled && isTransparentPage;

  const navBackground = !isLightMode
    ? "bg-white/95 backdrop-blur-md shadow-sm"
    : "bg-transparent";

  const textColor = isLightMode ? "text-gray-500" : "text-gray-900";
  const hoverColor = isLightMode ? "hover:text-white" : "hover:text-black";
  const iconColor = isLightMode ? "text-white" : "text-gray-900";

  // Logo: If Light Mode (Dark BG) -> Invert to White (assuming logo is black); Else -> Normal
  // Adjust 'invert' class based on your actual logo image color.
  // If logo is originally black: invert makes it white.
  const logoFilter = isLightMode ? "invert" : "";

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const formatSlug = (name) =>
    name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");

  const toggleMobileMenu = (menuName) => {
    setExpandedMobileMenu(expandedMobileMenu === menuName ? null : menuName);
  };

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

  return (
    <>
      {/* 
        =======================================================================
        TOP BAR (Desktop Only)
        Matches NavbarTop content
        ======================================================================= 
      */}
      <div className="hidden lg:block bg-[#1a1b2e] text-white font-sans relative z-[60]">
        <div className="px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-400"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            <span className="text-gray-400">
              <span className="hidden sm:inline">TOLL FREE : </span>
              <span className="text-[#ffb75e]">9818555792</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-[11px] font-bold tracking-wider">
            {topNavLinks.map((link) => {
              if (link.name === "LOGIN") {
                return token ? (
                  <button
                    key="logout"
                    onClick={() => {
                      logout();
                      navigate("/login");
                    }}
                    className="hover:text-[#ffb75e] transition-colors uppercase cursor-pointer"
                  >
                    LOGOUT
                  </button>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="hover:text-[#ffb75e] transition-colors"
                  >
                    {link.name}
                  </a>
                );
              }
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-[#ffb75e] transition-colors"
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* 
        =======================================================================
        MAIN NAVBAR
        Desktop: Split Links (Products Left, Company Right) - centered Logo
        Mobile: Hamburger Left, Logo Center, Cart Right
        ======================================================================= 
      */}
      <nav
        className={`w-full z-50 text-sm font-medium tracking-wide transition-all duration-300 
          lg:absolute lg:top-0 lg:left-0 lg:mt-12 
          ${isMobileMenuOpen ? "bg-white text-black" : `lg:${navBackground}`}
          ${navBackground} ${textColor}
        `}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* --- MOBILE: HAMBURGER (Left) --- */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-black hover:text-gray-600 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

            {/* --- DESKTOP: LEFT LINKS (Products) --- */}
            <div className="hidden lg:flex items-center px-10 space-x-8">
              <div
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveMenu("massage-chair")}
              >
                <button
                  className={`flex items-center text-xs transition-colors uppercase ${textColor}  ${
                    activeMenu === "massage-chair"
                      ? `border-b-2 ${textColor}`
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
                  className={`flex items-center text-xs transition-colors uppercase ${textColor}  ${
                    activeMenu === "foot-massager"
                      ? `border-b-2 ${textColor}`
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
                  className={`flex items-center text-xs transition-colors uppercase ${textColor} ${
                    activeMenu === "massager" ? `border-b-2 ${textColor}` : ""
                  }`}
                >
                  Massager <ChevronDown className="ml-1 w-4 h-4" />
                </button>
              </div>
            </div>

            {/* --- CENTER LOGO --- */}
            <div className="flex-shrink-0 flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
              <a href="/">
                <img
                  className={`w-32 h-6 object-contain `}
                  src="/logo.png"
                  alt="LOGO"
                />
              </a>
            </div>

            {/* --- DESKTOP: RIGHT LINKS (Company) --- */}
            <div className="hidden lg:flex items-center space-x-6">
              <a
                href="/about"
                className={`text-xs transition-colors uppercase ${textColor} `}
              >
                About Us
              </a>
              <a href="/blog" className={`${textColor} `}>
                Blog
              </a>
              <a
                href="/contact"
                className={`text-xs transition-colors uppercase ${textColor} `}
              >
                Contact Us                                                              
              </a>

              {/* CART ICON WITH BADGE */}
              <div
                className={`relative cursor-pointer transition-colors text-gray-500 `}
                onClick={() => navigate("/cart")}
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-md">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>

            {/* --- MOBILE: CART (Right) --- */}
            <div className="lg:hidden flex items-center">
              <div
                className={`relative cursor-pointer ${iconColor}`}
                onClick={() => navigate("/cart")}
              >
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* --- DESKTOP MEGA MENU DROPDOWN --- */}
        <div
          className={`hidden lg:block absolute left-0 w-full bg-[#15161c]/95 backdrop-blur-md border-t border-gray-800 shadow-2xl transition-all duration-500 ease-in-out overflow-hidden z-40 ${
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

        {/* --- MOBILE MENU (MINIMAL WHITE & PREMIUM) --- */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex justify-end sm:justify-start">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            {/* Content Drawer */}
            <div className="relative w-full sm:w-[350px] h-full bg-white shadow-2xl overflow-y-auto transform transition-transform duration-300 ease-in-out animate-slide-right">
              <div className="px-6 py-6 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="h-6 object-contain filter invert-0"
                  />{" "}
                  {/* Assuming logo works on white, else might need adjustment */}
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-gray-400 hover:text-black transition-colors"
                  >
                    <X size={24} strokeWidth={1.5} />
                  </button>
                </div>

                {/* Primary Products Section */}
                <div className="space-y-4">
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest pl-1">
                    Collections
                  </p>

                  {/* Accordion Item: Massage Chairs */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => toggleMobileMenu("massage-chair")}
                      className="flex items-center justify-between w-full px-5 py-4 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                      <span className="tracking-wide">Massage Chairs</span>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform duration-300 ${
                          expandedMobileMenu === "massage-chair"
                            ? "rotate-180 text-black"
                            : "rotate-0"
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedMobileMenu === "massage-chair"
                          ? "max-h-[1000px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-4 pt-0 grid grid-cols-2 gap-3 mt-1 bg-gray-50/50">
                        {chairData.map((group, groupIdx) => (
                          <React.Fragment key={groupIdx}>
                            {group.items.map((item) => (
                              <a
                                key={item.id}
                                href={`/products/${formatSlug(item.name)}`}
                                className="flex flex-col items-center p-3 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group"
                              >
                                <div className="w-full aspect-square mb-2 overflow-hidden flex items-center justify-center">
                                  <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                                  />
                                </div>
                                <span className="text-[10px] font-bold text-gray-600 text-center uppercase tracking-wider group-hover:text-black transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            ))}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Accordion Item: Foot Massagers */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => toggleMobileMenu("foot-massager")}
                      className="flex items-center justify-between w-full px-5 py-4 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                      <span className="tracking-wide">Foot Massagers</span>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform duration-300 ${
                          expandedMobileMenu === "foot-massager"
                            ? "rotate-180 text-black"
                            : "rotate-0"
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedMobileMenu === "foot-massager"
                          ? "max-h-[500px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-4 pt-0 grid grid-cols-2 gap-3 mt-1 bg-gray-50/50">
                        {footData.map((group, groupIdx) => (
                          <React.Fragment key={groupIdx}>
                            {group.items.map((item) => (
                              <a
                                key={item.id}
                                href={`/products/${formatSlug(item.name)}`}
                                className="flex flex-col items-center p-3 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group"
                              >
                                <div className="w-full aspect-square mb-2 overflow-hidden flex items-center justify-center">
                                  <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                                  />
                                </div>
                                <span className="text-[10px] font-bold text-gray-600 text-center uppercase tracking-wider group-hover:text-black transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            ))}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Accordion Item: Massagers */}
                  <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => toggleMobileMenu("massager")}
                      className="flex items-center justify-between w-full px-5 py-4 text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                      <span className="tracking-wide">Massagers</span>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform duration-300 ${
                          expandedMobileMenu === "massager"
                            ? "rotate-180 text-black"
                            : "rotate-0"
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedMobileMenu === "massager"
                          ? "max-h-[500px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-4 pt-0 grid grid-cols-2 gap-3 mt-1 bg-gray-50/50">
                        {massagerData.map((group, groupIdx) => (
                          <React.Fragment key={groupIdx}>
                            {group.items.map((item) => (
                              <a
                                key={item.id}
                                href={`/products/${formatSlug(item.name)}`}
                                className="flex flex-col items-center p-3 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group"
                              >
                                <div className="w-full aspect-square mb-2 overflow-hidden flex items-center justify-center">
                                  <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                                  />
                                </div>
                                <span className="text-[10px] font-bold text-gray-600 text-center uppercase tracking-wider group-hover:text-black transition-colors">
                                  {item.name}
                                </span>
                              </a>
                            ))}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Company Links Section */}
                <div className="pt-6 border-t border-gray-100">
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4 pl-1">
                    Company
                  </p>
                  <div className="space-y-1">
                    <a
                      href="/about"
                      className="block px-4 py-3 text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      About Us
                    </a>
                    <a
                      href="/blog"
                      className="block px-4 py-3 text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      Blog
                    </a>
                    <a
                      href="/contact"
                      className="block px-4 py-3 text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      Contact
                    </a>
                  </div>
                </div>

                {/* Support Links */}
                <div className="pt-6 border-t border-gray-100">
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4 pl-1">
                    Support
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {topNavLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="px-2 py-1 text-[10px] font-bold text-gray-500 hover:text-black transition-colors uppercase tracking-widest"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-6 pb-12 text-center">
                  <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white shadow-lg shadow-black/20">
                    <span className="text-gray-300 text-[10px] font-bold tracking-widest uppercase">
                      Toll Free
                    </span>
                    <span className="text-white font-medium text-sm tracking-wider">
                      9818555792
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
