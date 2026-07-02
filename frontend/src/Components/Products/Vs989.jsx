import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Spinner } from "../../Components/Loader";

import {
  Play,
  X,
  ShoppingCart,
  ShoppingBag,
  Star,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Share2,
  Printer,
} from "lucide-react";

import Banner from "../../Pages/Home/Banner";
import TestimonialsSection from "../../Pages/Home/Testimonials";
import ReviewRating from "../../Pages/Home/Reviews";

// --- Mock Data ---
const product = {
  id: "694b8d3bc4a7c76f1d343b7a",
  title: "VS 989",
  price: "₹195,000.00",
  mrpr: "₹225,000.00",
  savings: "₹60,000.00",
  images: [
    "/Products/Vs-989/main.jpg",
    "/Products/Vs-989/2.jpg",
    "/Products/Vs-989/3.jpg",
    "/Products/Vs-989/4.jpg",
    "/Products/Vs-989/5.gif",
    "/Products/Vs-989/6.gif",
  ],
  videos: [
    {
      id: "v1",
      thumbnail: "https://www.youtube.com/watch?v=-AC7zRNmOek",
      title: "Ads",
      videoUrl: "https://www.youtube.com/watch?v=-AC7zRNmOek",
    },
    {
      id: "v2",
      thumbnail: "https://placehold.co/200x120/1a1a1a/fff?text=How+to+Operate",
      title: "How to Operate",
      videoUrl: "https://www.w3schools.com/html/movie.mp4",
    },
    {
      id: "v3",
      thumbnail: "https://placehold.co/200x120/1a1a1a/fff?text=Show+Room",
      title: "Show Room",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
  ],
  colors: [
    { name: "White", img: "/Products/VS901/whitegold.jpg" },
    { name: "Black", img: "/Products/VS901/blackgold.jpg" },
  ],
};

// --- NEW ZOOM COMPONENT ---
// Ye component mouse hover par image ko zoom karke dikhata hai
// --- NEW ZOOM COMPONENT ---
// Ye component mouse hover par image ko zoom karke dikhata hai (Vs14 Style)
const ZoomableImage = ({ src, alt }) => {
  // State to manage transform origin and scale
  const [zoomStyle, setZoomStyle] = useState({
    transformOrigin: "center center",
    transform: "scale(1)",
  });

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();

    // Calculate mouse position as percentage
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      transformOrigin: `${x}% ${y}%`, // Set the pivot point to mouse position
      transform: "scale(2.5)", // Zoom level (2.5x)
    });
  };

  const handleMouseLeave = () => {
    // Reset to normal when mouse leaves
    setZoomStyle({
      transformOrigin: "center center",
      transform: "scale(1)",
    });
  };

  return (
    <div
      className="relative w-full h-[400px] sm:h-[500px] overflow-hidden cursor-crosshair flex justify-center items-center" // Removed bg-gray-50 to match 989
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-full object-contain transition-transform duration-100 ease-out"
        style={{ ...zoomStyle, pointerEvents: "none" }} // Added pointerEvents none for smoother feel if needed, aligned with Vs14 but modified gently
      />
    </div>
  );
};

// --- Hero Section ---
const HeroSection = () => (
  <div className="relative w-full   h-[40vh] lg:h-[90vh] bg-black overflow-hidden group">
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <video
        className="w-full h-full object-cover pointer-events-none"
        src="/Video/vs989.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
    <div className="absolute inset-0 bg-black/30"></div>
  </div>
);

// --- Top Technology Section ---
const SectionOne = () => {
  return (
    <div className="w-full bg-white pt-24 pb-2 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 mb-12">
        <div className="mb-8 lg:mb-12">
          <span className="text-[10px] font-extrabold text-gray-900 tracking-[0.2em] uppercase  pb-1">
            SEC.
            <hr></hr>
          </span>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <p className="text-gray-500 text-[11px] mb-3 tracking-wider uppercase font-medium">
              Synchronizes massage with intellectual dual core.
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Intellectual Dual Core, Synchronized Massage.
            </h2>
          </div>

          <div className="max-w-md lg:text-right pb-1">
            <p className="text-[11px] text-gray-500 leading-6 font-medium tracking-wide uppercase">
              Upper movement 4D tooth motive movement + lower movement 3D large
              movement as two massuers two hands at the same time massage
              efficiency is more than 1 + 1, soothe all day fatigue.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-0 flex justify-center">
        <div className="relative w-full md:w-11/12 lg:w-full lg:max-w-7xl h-[130px] md:h-[450px] lg:h-[400px] overflow-hidden ">
          <div
            className="w-full h-[130px] md:h-[450px] lg:h-[400px] bg-contain lg:bg-cover bg-center "
            style={{
              backgroundImage: 'url("/Products/Vs-989/cutout1.jpg")',
            }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Bottom Technology Section ---
const Sectiontwo = () => {
  return (
    <div className="w-full bg-white  overflow-hidden font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full lg:w-1/3 flex flex-col justify-center">
          <p className="text-gray-500 text-xs lg:text-sm uppercase tracking-[0.15em] mb-5 font-bold">
            Smart USB port enables effortless wireless charging while you relax
            comfortably
          </p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
            Built-In Wireless Charging Convenience
          </h3>
          <p className="text-gray-500 text-[11px] leading-relaxed tracking-wide uppercase max-w-sm font-medium">
            Charge your device seamlessly during use, eliminating cable clutter
            and enhancing overall relaxation experience.
          </p>
        </div>

        <div className="w-full lg:w-140 pb-5 relative h-40 md:h-[500px] lg:h-[300px] ">
          <div
            className="w-full  h-full bg-cover ml-0 lg:ml-52"
            style={{
              backgroundImage: 'url("/Products/Vs-989/cutout2.jpg")',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// --- Auto Programs Section ---
const Sectionthree = () => {
  return (
    <div className="w-full bg-white pt-16 pb-12 font-sans border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col items-center">
        {/* Image */}
        <div className="w-full max-w-2xl mb-10 flex justify-center">
          <img
            src="/Products/Vs-989/VS-9898.jpg"
            alt="Full Body Airbag Massage Chair"
            className="w-full h-auto object-contain max-h-[200px] lg:max-h-[500px]"
          />
        </div>

        {/* Content */}
        <div className="text-center max-w-3xl">
          <p className="text-gray-500 text-sm mb-3 font-medium">
            Full Body Compression Therapy
          </p>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Full Body Airbag Massage for Deep Relaxation
          </h2>

          <p className="text-gray-500 text-xs md:text-lg leading-relaxed tracking-wide max-w-2xl mx-auto">
            Multiple airbags are strategically placed at the shoulders, arms,
            waist, calves, and feet to deliver a 3D surround compression
            massage. With 5 adjustable airbag intensity levels, this system
            enhances blood circulation, relieves muscle tension, and provides a
            soothing full-body massage experience.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Manual Massage Techniques Section ---
const Sectionfour = () => {
  return (
    <div className="w-full bg-white py-20 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            SL-Track Ergonomic Technology
          </h2>

          <p className="text-gray-500 text-sm md:text-lg mb-4 leading-relaxed font-normal">
            Comprehensive massage coverage from neck to thighs
          </p>

          <p className="text-gray-500 text-sm md:text-base leading-7 max-w-lg mb-4">
            Designed to match the natural curvature of the human spine, the
            extended rail system provides a seamless massage experience. The
            rollers glide continuously from the top of your neck, down through
            the back and waist, reaching all the way to the buttocks and thighs
            for complete body relaxation.
          </p>

          <ul className="text-gray-500 text-sm md:text-base leading-7 space-y-2">
            <li>• Targeted Neck & Shoulder relief</li>
            <li>• Full Back & Waist support</li>
            <li>• Deep massage for Buttocks & Thighs</li>
            <li>• Ergonomic body-curve fit</li>
          </ul>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="/Products/Vs-989/section4.gif"
            alt="SL-Track Massage Mechanism"
            className="w-full h-80 lg:h-120 max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

// --- EXACT IMAGE SECTION (UNIQUE SECTION) ---
const Sectionfive = () => {
  return (
    <div className="w-full bg-white py-10 lg:py-24 font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-10 lg:py-20 relative min-h-[400px] flex flex-col lg:block">
        {/* Top Left Text */}
        <div className="lg:absolute lg:top-0 lg:left-6 xl:left-20 z-10 text-center lg:text-left mb-8 lg:mb-0">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            4D Massage
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-full lg:max-w-[260px] leading-snug mx-auto lg:mx-0">
            Next-generation rollers for deeper, wider, and more flexible massage
            control
          </p>
        </div>

        {/* Center Image */}
        <div className="w-full flex justify-center items-center py-4 lg:py-20 lg:absolute lg:inset-0 pointer-events-none">
          <img
            src="/Products/Vs-989/Section5.gif"
            alt="4D Massage Roller Technology"
            className="w-full max-w-md lg:max-w-xl object-contain"
          />
        </div>

        {/* Bottom Right Text */}
        <div className="lg:absolute lg:bottom-0 lg:right-6 xl:right-20 z-10 text-center lg:text-left mt-8 lg:mt-0">
          <p className="text-gray-500 text-xs md:text-lg leading-relaxed max-w-full lg:max-w-[320px] ml-auto mr-auto lg:ml-auto lg:mr-0 lg:text-right">
            0–12 cm adjustable massage depth,
            <br />
            3–16 cm adjustable massage width,
            <br />
            6 levels of intensity control,
            <br />
            Extended roller reach from the backrest
          </p>
        </div>
      </div>
    </div>
  );
};

const Sectionsix = () => {
  return (
    <div className="w-full bg-white py-10 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            Smart Space Optimization
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10 leading-tight">
            Space Saving Design
          </h2>

          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            The chair intelligently slides forward while reclining, allowing you
            to enjoy full relaxation even in compact spaces. This space-saving
            mechanism ensures maximum comfort without requiring extra room
            behind the chair.
          </p>

          <p className="text-gray-500 text-sm md:text-base leading-7 max-w-lg">
            Perfect for modern homes, offices, and apartments where efficient
            use of space meets premium relaxation.
          </p>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="/Products/Vs-989/VS-98912.jpg"
            alt="Space Saving Massage Chair Design"
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

const InteractiveFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: "01",
      title: "Product Overview",
      shortDesc:
        "The Spine Jadex massage chair - LI7001, The epitome of perfection.",
      points: [
        "The Spine Jadex massage chair – LI7001, The epitome of perfection, crafted with state-of-the-art design and is uniquely fabricated, unlike any other.",
        "This high-class and extravagant massage chair is the most elegant of all. It gives so much contentment and nirvana.",
        "Built with high caliber, the massage chair performs the best massage techniques that can avail you with a joyous bliss of well-being.",
        "LI7001 is a lavish organic therapy that can satisfy your needs to the fullest.",
      ],
    },
    {
      id: "02",
      title: "Special Features",
      shortDesc: "30+ Innovative massage techniques and AI-driven technology.",
      points: [
        "Equipped with over 30+ innovative massage techniques that mimics human touch.",
        "Voice control features for hands-free operation.",
        "AI-driven body scanning technology to adapt to your body shape perfectly.",
        "Dual-core system for simultaneous neck and back massage.",
      ],
    },
    {
      id: "03",
      title: "Technical Features",
      shortDesc: "Advanced engineering and carbon fiber heating technology.",
      // Image ke mutabiq exact technical data
      points: [
        "Packing dimensions in cms : 150 x 80 x 100",
        "Upright size : 1420 x 766 x 930",
        "Side Panel: 1640 x 755 x 530",
        "Gross weight : 107 Kg",
        "Net weight : 90 Kg",
        "Input voltage : 220-240V",
        "Power : 150W",
      ],
      hasDisclaimer: true, // Technical features ke liye disclaimer dikhane ke liye
    },
  ];

  return (
    <div className="w-full bg-white font-sans py-12">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16">
        {/* Responsive Tab Headers */}
        <div className="flex flex-row overflow-x-auto no-scrollbar border-b border-gray-100">
          {features.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(index)}
              className={`flex-1 min-w-[140px] py-5 px-4 text-center text-[13px] font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === index
                  ? "bg-[#efefef] text-gray-900 border-t-4 border-black"
                  : "bg-white text-gray-500 hover:bg-gray-50"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Dynamic Content Area */}
        <div className="bg-[#efefef] p-8 md:p-16 min-h-[450px]">
          <div className="max-w-4xl animate-fadeIn">
            {/* Heading inside content */}
            <h2 className="text-xl md:text-2xl font-bold text-gray-700 mb-10">
              {features[activeTab].title}
            </h2>

            {/* List of Points with Star Icons */}
            <div className="space-y-6">
              {features[activeTab].points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <Star className="w-4 h-4 mt-1 shrink-0 fill-gray-500 text-gray-500" />
                  <p className="text-[14px] md:text-[16px] leading-relaxed text-gray-600 font-semibold">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* Disclaimer Section (Only shows if hasDisclaimer is true) */}
            {features[activeTab].hasDisclaimer && (
              <div className="mt-12 pt-8 border-t border-gray-300 space-y-4">
                <h3 className="text-lg font-bold text-gray-800">
                  User Compatibility Disclaimer
                </h3>
                <p className="text-gray-600 font-medium italic">
                  For Best Results and Warranty Validity
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  This chair is designed for effective performance within
                  specified voltage and weight limits. Please refer to the
                  manual for detailed safety instructions.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- IMAGE GALLERY SLIDER SECTION ---

const ImageGallerySlider = () => {
  const galleryImages = [
    "/Products/Vs-989/s1.jpg",
    "/Products/Vs-989/VS-98912.jpg",
    "/Products/Vs-989/s3.jpg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  return (
    <div className="w-full bg-black py-16 px-4 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-white text-xl font-bold mb-10 tracking-widest uppercase">
          Image Gallery
        </h2>

        {/* Container: Added relative for positioning elements inside */}
        <div className="relative group overflow-hidden rounded-lg border border-white/10">
          {/* --- NEW: Gradient Spotlight Effect --- */}
          {/* Yeh div images ke peeche ek gray glow create karega */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[radial-gradient(circle,rgba(150,150,150,0.25)_0%,transparent_70%)] blur-3xl pointer-events-none z-0"></div>
          {/* -------------------------------------- */}

          {/* Main Image Slider */}
          {/* Added 'relative z-10' to keep images above the light */}
          <div
            className="flex transition-transform duration-700 ease-in-out relative z-10"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {galleryImages.map((img, index) => (
              <div key={index} className="min-w-full flex justify-center">
                <img
                  src={img}
                  alt={`Gallery ${index}`}
                  className="max-h-[600px] object-contain p-4 md:p-10 drop-shadow-2xl"
                />
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {/* Added z-20 to ensure buttons are clickable over the light and images */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition-all z-20"
          >
            <span className="text-3xl font-light">‹</span>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition-all z-20"
          >
            <span className="text-3xl font-light">›</span>
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {galleryImages.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentSlide === i ? "bg-white w-4" : "bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Product Page ---
const Vs989 = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { fetchCartCount } = useCart();

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [paymentOption, setPaymentOption] = useState("full");
  const [loading, setLoading] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  // --- Real Logic for Cart ---
  const handleAddToCart = async () => {
    const storedToken = localStorage.getItem("token") || token;
    if (!storedToken) {
      toast.error("Please login first to add items to cart!");
      navigate("/login");
      return Promise.resolve(false);
    }

    setLoading(true);

    try {
      // Artificial delay to show loader
      await new Promise((resolve) => setTimeout(resolve, 800));

      const config = {
        headers: {
          Authorization: `Bearer ${storedToken}`,
          "Content-Type": "application/json",
        },
      };

      const productData = {
        productId: product.id,
        title: product.title,
        price: 185000,
        image: product.images[0],
      };

      const apiUrl = import.meta.env.VITE_API_URL;
      await axios.post(`${apiUrl}/cart/add`, productData, config);
      fetchCartCount();
      toast.success("Added to Cart Successfully!", {
        style: { background: "#4caf50", color: "#fff" },
      });
      setLoading(false);
      return Promise.resolve(true);
    } catch (error) {
      console.error(error);
      toast.error("Failed to add to cart. Please try again.");
      setLoading(false);
      return Promise.resolve(false);
    }
  };

  const handleBuyNow = async () => {
    setBuyNowLoading(true);
    const storedToken = localStorage.getItem("token") || token;

    if (!storedToken) {
      toast.error("Please login first to buy!");
      navigate("/login");
      setBuyNowLoading(false);
      return;
    }

    try {
      // Artificial delay to show loader
      await new Promise((resolve) => setTimeout(resolve, 800));

      const config = {
        headers: {
          Authorization: `Bearer ${storedToken}`,
          "Content-Type": "application/json",
        },
      };

      const productData = {
        productId: product.id,
        title: product.title,
        price: 185000,
        image: product.images[0],
      };

      const apiUrl = import.meta.env.VITE_API_URL;
      await axios.post(`${apiUrl}/cart/add`, productData, config);
      fetchCartCount();

      setBuyNowLoading(false);
      navigate("/checkout");
    } catch (error) {
      console.error(error);
      toast.error("Failed to process request");
      setBuyNowLoading(false);
    }
  };

  return (
    <div className="font-sans bg-white text-gray-800">
      <Toaster position="top-center" reverseOrder={false} />
      {/* <HeroSection /> */}

      <div className="text-center mt-0 md:mt-10 py-12">
        <h2 className="text-3xl font-bold uppercase tracking-widest text-gray-900">
          Overview
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-5 md:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full overflow-hidden mb-6 bg-white select-none">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {product.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="w-full shrink-0 flex items-center justify-center"
                  >
                    {/* YAHAN HUMNE ZOOM COMPONENT USE KIYA HAI */}
                    <ZoomableImage src={img} alt={`Product view ${idx}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide px-2">
              {product.images.map((thumb, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative w-16 h-16 shrink-0 cursor-pointer overflow-hidden rounded-sm ${
                    activeIndex === idx
                      ? "border-2 border-gray-800"
                      : "border border-gray-200 opacity-60"
                  }`}
                >
                  <img
                    src={thumb}
                    alt="thumb"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* <div className="flex gap-6 overflow-x-auto pb-2 px-2">
              {product.videos.map((vid) => (
                <div
                  key={vid.id}
                  className="flex flex-col items-center cursor-pointer flex-shrink-0 w-44 group"
                  onClick={() => setSelectedVideo(vid.videoUrl)}
                >
                  <div className="relative w-full h-28 bg-black overflow-hidden shadow-sm hover:shadow-lg transition-all">
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-xs font-bold mt-3 text-gray-800 uppercase tracking-wide group-hover:text-blue-600">
                    {vid.title}
                  </p>
                </div>
              ))}
            </div> */}
          </div>

          <div className="lg:col-span-5 pt-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>

            <div className="flex flex-col justify-start items-start mb-8">
              <div className="w-full">
                <div className="text-4xl font-normal text-gray-600 mb-2">
                  {product.price}
                </div>
                {/* <div className="inline-block bg-green-600 text-white text-[10px] font-bold px-2 py-1 mb-2 rounded-sm uppercase">
                  You Save {product.savings}
                </div>
                <div className="text-sm text-gray-500 font-medium">
                  M.R.P: <span className="line-through">{product.mrpr}</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Inclusive of all taxes
                </div> */}
              </div>
            </div>

            <div className="mt-4 space-y-3 mb-4">
              <div className="flex items-center gap-3">
                <img
                  src="/a1.png"
                  alt="Secure Transactions"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-sm text-gray-700 font-medium">
                  Secure Transactions
                </span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src="/a2.png"
                  alt="Return Policy"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-sm text-gray-700 font-medium">
                  5 Day Return Policy
                </span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src="/a3.png"
                  alt="COD Available"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-sm text-gray-700 font-medium">
                  Cash on Delivery available
                </span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src="/a4.png"
                  alt="Prepaid Offer"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-sm text-gray-700 font-medium">
                  Fast Delivery
                </span>
              </div>
            </div>

            <div className="flex items-start gap-6 mb-8 border-t border-gray-100 pt-8">
              <img
                src="/warranty/2year.png"
                className="w-24 h-20"
                alt="warranty tag"
              />

              <p className="text-sm lg:text-base text-gray-800 leading-5 tracking-tight pt-2">
                2 Years On-Site Doorstep Warranty
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={loading || buyNowLoading}
                  className={`flex-1 flex items-center justify-center space-x-2 border border-gray-300 bg-white py-4 text-xs font-bold uppercase text-gray-700 hover:bg-gray-50 transition-colors tracking-widest ${loading || buyNowLoading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <Spinner size="sm" color="text-gray-600" />
                      <span>Adding...</span>
                    </div>
                  ) : (
                    <>
                      <ShoppingCart size={14} /> <span>Add to Cart</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={loading || buyNowLoading}
                  className={`flex-1 flex items-center justify-center space-x-2 border border-transparent bg-black text-white py-4 text-xs font-bold uppercase hover:bg-gray-800 transition-colors tracking-widest ${loading || buyNowLoading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {buyNowLoading ? (
                    <div className="flex items-center gap-2">
                      <Spinner size="sm" color="text-white" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <>
                      <ShoppingBag size={14} /> <span>Buy Now</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionOne />
      <Sectiontwo />
      <Sectionthree />
      <Sectionfour />
      <Sectionfive />
      <Sectionsix />
      <InteractiveFeaturesSection />
      <ImageGallerySlider />
      <ReviewRating/>
      <Banner />
      {/* <TestimonialsSection /> */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg shadow-2xl overflow-hidden">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full"
            >
              <X size={24} />
            </button>
            <video controls autoPlay className="w-full h-full">
              <source src={selectedVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vs989;
