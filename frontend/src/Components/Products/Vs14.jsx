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
  CreditCard,
  Smartphone,
  Wallet,
  ShieldCheck,
} from "lucide-react";

import Banner from "../../Pages/Home/Banner";
import TestimonialsSection from "../../Pages/Home/Testimonials";
import ReviewRating from "../../Pages/Home/Reviews";

// --- Mock Data ---
const product = {
  id: "69467902b4816c7804e61a14",
  title: "VS 14 - The most advanced massage chair by Spinejadex",
  price: "₹67,999",
  mrpr: "₹75,000.00",
  savings: "₹7,000.00",
  images: [
    "/Products/Vs-14/VS-14 1.jpg",
    "/Products/Vs-14/VS-14 6.jpg",
    "/Products/Vs-14/VS-14 5.jpg",
    "/Products/Vs-14/VS-14 4.jpg",
    "/Products/Vs-14/VS-14 3.jpg",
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
    { name: "", img: "" },
    { name: "", img: "/Products/Vs14/blackgold.jpg" },
  ],
};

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
      className="relative w-full h-[400px] sm:h-[500px] overflow-hidden cursor-crosshair flex justify-center items-center bg-gray-50"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-full object-contain transition-transform duration-100 ease-out"
        style={zoomStyle} // Apply the dynamic styles here
      />
    </div>
  );
};

// --- Hero Section ---
const HeroSection = () => (
  <div className="relative w-full   h-[40vh] lg:h-[90vh] bg-black overflow-hidden group">
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <iframe
        className="w-full h-full scale-[1.35] pointer-events-none"
        src=" "
        title="Hero Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{ pointerEvents: "none" }}
      ></iframe>
    </div>
    <div className="absolute inset-0 bg-black/30"></div>
  </div>
);

// --- Top Technology Section ---
const SectionOne = () => {
  return (
    <div className="w-full bg-white pt-24 pb-6 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 mb-14">
        {/* Section Tag */}
        <div className="mb-8 lg:mb-12">
          <span className="text-[10px] font-extrabold text-gray-900 tracking-[0.25em] uppercase pb-1 block">
            SEC.
            <hr className="mt-1 w-6 border-gray-400" />
          </span>
        </div>

        {/* Content Row */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-10">
          {/* Left Content */}
          <div className="max-w-2xl">
            <p className="text-gray-500 text-[11px] mb-4 tracking-widest uppercase font-medium">
              Smart power • effortless control • premium experience
            </p>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              USB Wired Charging
            </h2>

            <p className="text-sm text-gray-600 leading-7">
              The intelligently designed control panel integrates USB wired
              charging with multi-function shortcut buttons, delivering
              uninterrupted power and instant access to all essential features.
            </p>
          </div>

          {/* Right Content */}
          <div className="max-w-md lg:text-right pb-1">
            <p className="text-[11px] text-gray-500 leading-6 font-medium tracking-wide uppercase">
              The USB wired charging system provides a stable and continuous
              power supply, eliminating battery concerns during extended use.
              Precision shortcut buttons allow one-touch control of massage
              modes, intensity levels, direction adjustment, heating, and
              Bluetooth music playback. A premium rotary knob ensures smooth and
              accurate adjustments with minimal effort.
            </p>
          </div>
        </div>
      </div>

      {/* Image Section */}
      <div className="w-full px-4 sm:px-6 lg:px-0 flex justify-center">
        <div className="relative w-full md:w-11/12 lg:w-full lg:max-w-7xl h-[160px] md:h-[450px] lg:h-[420px] overflow-hidden">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: 'url("/Products/Vs-14/cutout1.jpg")',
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
    <div className="w-full bg-white overflow-hidden font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-14 lg:gap-24">
        {/* Left Content */}
        <div className="w-full lg:w-1/3 flex flex-col justify-center">
          <p className="text-gray-500 text-xs uppercase tracking-[0.15em] mb-4 font-semibold">
            U-pillow neck massage
          </p>

          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Fully Wrapped Neck Support
          </h3>

          <p className="text-gray-500 text-[11px] tracking-wide uppercase max-w-sm font-medium">
            Soft airbag compression gently cradles the neck and head, promoting
            deep relaxation and better sleep.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-[35rem] pb-5 relative h-[10rem] md:h-[500px] lg:h-[300px]">
          <div
            className="w-full h-full bg-cover ml-0 lg:ml-52"
            style={{
              backgroundImage: 'url("/Products/Vs-14/cutout2.jpg")',
            }}
          />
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
            src="/Products/Vs-14/VS-14 2.jpg"
            alt="Hip Roller Massage System"
            className="w-full h-auto object-contain max-h-[200px] lg:max-h-[500px]"
          />
        </div>

        {/* Content */}
        <div className="text-center max-w-3xl">
          <p className="text-gray-500 text-sm mb-3 font-medium uppercase tracking-wider">
            Deep rolling • precise kneading • full body relief
          </p>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-5 tracking-tight">
            Advanced Hip Roller with Full-Body Kneading Massage
          </h2>

          <p className="text-gray-500 text-xs md:text-sm leading-relaxed uppercase tracking-wide max-w-2xl mx-auto">
            The advanced roller system follows the natural curve of the spine,
            delivering targeted kneading massage from neck and shoulders to the
            back, waist, and hip area. The hip roller provides deep pressure
            stimulation to relieve tension, improve circulation, and enhance
            overall comfort, offering a professional-grade massage experience at
            home.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- EXACT IMAGE SECTION (UNIQUE SECTION) ---
const Sectionfive = () => {
  return (
    <div className="w-full bg-white py-16 lg:py-24 font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-20 relative min-h-[400px] md:min-h-[600px] flex items-center">
        {/* Top Left Text - Updated based on Image Text */}
        <div className="absolute top-0 left-6 lg:left-20 z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            WAIST AND LEG HEATING
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-[200px] leading-snug">
            Feel the warmth of the massage chair
          </p>
        </div>

        {/* Center Image (Massage Chair) */}
        <div className="w-full flex justify-center items-center py-20">
          <img
            src="/Products/Vs-14/VS-14 6.jpg"
            alt="Waist and Leg Heating Feature"
            className="w-full max-w-xl object-contain"
          />
        </div>

        {/* Bottom Right Text - Updated to describe the heating features shown visually */}
        <div className="absolute bottom-0 right-6 lg:right-20 z-10 text-right lg:text-left">
          <p className="text-gray-500 text-xs md:text-lg leading-relaxed max-w-[280px] ml-auto">
            Targeted lumbar heating,
            <br />
            Soothing calf warmth,
            <br />
            Deep muscle relaxation,
            <br />
            Therapeutic heat comfort
          </p>
        </div>
      </div>
    </div>
  );
};

const InteractiveFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState(1); // Start with 'Special Features' active to show the main feature

  const features = [
    {
      id: "01",
      title: "Product Overview",
      shortDesc:
        "Experience the ultimate in complete spine solutions with our advanced massage chair.",
      points: [
        "SPINE JADEX provides a complete spine solution, now with an enhanced leg massage function for total body relief.",
        "This luxurious chair is designed to offer a deeply relaxing and therapeutic experience for your entire body.",
        "Crafted with premium materials and an ergonomic design to ensure maximum comfort and support during every session.",
        "The perfect addition to your home wellness routine, delivering targeted relief exactly where you need it.",
      ],
    },
    {
      id: "02",
      title: "Special Features",
      shortDesc:
        "Highlighting the new Added Leggings Function and other advanced therapeutic features.",
      points: [
        "**ADDED LEGGINGS FUNCTION:** Features comprehensive leg and foot massage with airbags and rollers for deep, soothing relief.",
        "Advanced calf kneading and foot rolling techniques specifically designed to alleviate muscle fatigue and improve circulation.",
        "Complete spine massage coverage, extending from your neck down to your glutes, for total back relaxation.",
        "Intelligent body scanning technology that automatically customizes the massage experience to your unique physique.",
      ],
    },
    {
      id: "03",
      title: "Technical Features",
      shortDesc:
        "Specifications and operational details for optimal performance.",
      // Placeholder technical data as specific details are not in the image
      points: [
        "Dimensions (Upright): Approx. 140 x 75 x 110 cm",
        "Reclined Dimensions: Approx. 165 x 75 x 90 cm",
        "Net Weight: Approx. 85 Kg",
        "Power Consumption: 120W",
        "Voltage: 220-240V ~ 50/60Hz",
        "Airbags: Multiple airbags for shoulders, arms, legs, and feet",
      ],
      hasDisclaimer: true, // Technical features ke liye disclaimer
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
                  <Star className="w-4 h-4 mt-1 flex-shrink-0 fill-gray-500 text-gray-500" />
                  <p
                    className="text-[14px] md:text-[16px] leading-relaxed text-gray-600 font-semibold"
                    dangerouslySetInnerHTML={{
                      __html: point.replace(
                        /\*\*(.*?)\*\*/g,
                        "<strong>$1</strong>",
                      ),
                    }}
                  />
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

// --- Manual Massage Techniques Section ---
const Sectionfour = () => {
  return (
    <div className="w-full bg-white py-20 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <p className="text-gray-500 text-xs uppercase tracking-[0.15em] mb-4 font-semibold">
            Leg & foot massage system
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Precision Airbag & Roller Care
          </h2>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-lg mb-4">
            Multi-zone airbags and foot rollers work together to relieve tension
            from thighs to soles.
          </p>

          <ul className="text-gray-500 text-sm leading-7 space-y-1">
            <li>• Thigh & knee airbag wrap</li>
            <li>• Calf compression massage</li>
            <li>• Foot roller scraping & kneading</li>
          </ul>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="/Products/Vs-14/VS-14 7.jpg"
            alt="Leg and Foot Massage System"
            className="w-full h-80 lg:h-[30rem] max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

const Sectionsix = () => {
  return (
    <div className="w-full bg-white py-10 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          {/* Sub-heading updated for context */}
          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            Enhanced Leg Care
          </p>

          {/* Main Heading updated based on Image Text */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10 leading-tight uppercase">
            ADDED LEGGINGS FUNCTION
          </h2>

          {/* Description updated to describe the leg function */}
          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            Experience superior lower body relief with the added leggings
            function. This specialized feature targets the knees and calves,
            offering deep compression and kneading to alleviate fatigue and
            revitalize tired legs.
          </p>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="/Products/Vs-14/VS-14 4.jpg"
            alt="Massage Chair with Leggings Function"
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

// --- IMAGE GALLERY SLIDER SECTION ---

const ImageGallerySlider = () => {
  const galleryImages = [
    "/Products/Vs-14/VS-14 1.jpg",
    "/Products/Vs-14/VS-14 2.jpg",
    "/Products/Vs-14/VS-14 3.jpg",
    "/Products/Vs-14/VS-14 4.jpg",
    "/Products/Vs-14/VS-14 5.jpg",
    "/Products/Vs-14/VS-14 6.jpg",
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[radial-gradient(circle,_rgba(150,150,150,0.25)_0%,_transparent_70%)] blur-3xl pointer-events-none z-0"></div>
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
const Vs14 = () => {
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
        price: 68000,
        image: product.images[0],
      };

      const apiUrl = import.meta.env.VITE_API_URL;
      await axios.post(`${apiUrl}/cart/add`, productData, config);
      fetchCartCount();
      toast.success("Added to Cart Successfully!", {
        style: { background: "#4caf50", color: "#fff" },
      });
      setLoading(false);
      return Promise.resolve(true); // Signal success
    } catch (error) {
      console.error(error);
      toast.error("Failed to add to cart. Please try again.");
      setLoading(false);
      return Promise.resolve(false); // Signal failure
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
        price: 68000,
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

      <div className="text-center  mt-0 md:mt-10 py-12">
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
                    className="w-full flex-shrink-0 flex items-center justify-center"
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
                  className={`relative w-16 h-16 flex-shrink-0 cursor-pointer overflow-hidden rounded-sm ${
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
          </div>

          <div className="lg:col-span-5 pt-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>

            <div className="flex flex-row justify-between items-start mb-0">
              <div className="flex-1 pr-4">
                <div className="text-4xl font-normal text-gray-600 mb-2">
                  {product.price}
                </div>
                {/* <div className="inline-block bg-green-600 text-white text-[10px] font-bold px-2 py-1 mb-2 rounded-sm uppercase">
                  You Save {product.savings}
                </div> */}
                {/* <div className="text-sm text-gray-500 font-medium">
                  M.R.P: <span className="line-through">{product.mrpr}</span>
                </div> */}
                <div className="text-xs text-gray-400 mt-1">
                  Inclusive of all taxes
                </div>
              </div>
              <div className="w-48 flex flex-col space-y-3">
                {/* Amazon Button - Display Only */}
                <div className="w-full flex items-center justify-center space-x-2 border border-gray-300 bg-white py-2.5 text-xs font-bold uppercase text-gray-900 cursor-default">
                  <span>Buy Now @</span>
                  <img
                    src="/amazon.png"
                    alt="Amazon"
                    className="h-4 object-contain"
                  />
                </div>

                {/* Flipkart Button - Display Only */}
                <div className="w-full flex items-center justify-center space-x-2 border border-gray-300 bg-white py-2.5 text-xs font-bold uppercase text-gray-900 cursor-default">
                  <span>Buy Now @</span>
                  <img
                    src="/flipkart.png"
                    alt="Flipkart"
                    className="h-6 object-contain"
                  />
                </div>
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
            <div className="mt-8 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                  100% Safe & Secure Payments
                </h4>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50 min-w-[80px]">
                  <img src="/a1.png" className="w-6 h-6 text-blue-600 mb-1" />
                </div>
                <div className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50 min-w-[80px]">
                  <CreditCard className="w-6 h-6 text-indigo-600 mb-1" />
                </div>
                <div className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50 min-w-[80px]">
                  <Wallet className="w-6 h-6 text-orange-600 mb-1" />
                </div>
                <div className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-lg bg-gray-50 min-w-[80px]">
                  <Wallet className="w-6 h-6 text-orange-600 mb-1" />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6 mt-8 mb-12 border-t border-gray-100 pt-8">
              <img
                src="/warranty/2year.png"
                className="w-24 h-20"
                alt="warranty tag"
              />
              <p className="text-sm lg:text-base text-gray-500 leading-5 tracking-tight pt-2">
                2 Years On-Site Doorstep Warranty
              </p>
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

export default Vs14;
