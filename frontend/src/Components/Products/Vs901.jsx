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

// --- Mock Data (Preserved from Original Vs901) ---
const product = {
  id: "69467902b4816c7804e61a07", // Real ID
  title: "VS 901 Supreme Hybrid Massage Chair",
  category: "Massage Chair",
  price: "₹3,20,000",
  mrpr: "₹6,00,000",
  savings: "₹2,50,000",
  images: [
    "/Products/VS901/VS-9011.webp",
    "/Products/VS901/VS-9012.webp",
    "/Products/VS901/VS-9013-scaled.webp",
    "/Products/VS901/VS-9015.webp",
    "/Products/VS901/VS-9016.webp",
  ],
  videos: [
    {
      id: 1,
      thumbnail: "/Products/VS901/video-thumb1.jpg",
      videoSrc: "/Products/VS901/demo-video-1.mp4",
      title: "Experience the Hybrid Technology",
    },
    {
      id: 2,
      thumbnail: "/Products/VS901/video-thumb2.jpg",
      videoSrc: "/Products/VS901/demo-video-2.mp4",
      title: "Dual Core Mechanism In Action",
    },
  ],
  colors: [
    { name: "Black", img: "/Products/VS901/blackgold.jpg" },
    { name: "Brown", img: "/Products/VS901/whitegold.jpg" },
  ],
};

// --- NEW ZOOM COMPONENT ---
const ZoomableImage = ({ src, alt }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setPosition({ x, y });
  };

  return (
    <div
      className="relative w-full h-[400px] sm:h-[500px] overflow-hidden cursor-crosshair flex justify-center items-center"
      onMouseEnter={() => setShowZoom(true)}
      onMouseLeave={() => setShowZoom(false)}
      onMouseMove={handleMouseMove}
    >
      <img
        src={src}
        alt={alt}
        className={`max-w-full max-h-full object-contain mx-auto transition-opacity duration-200 ${
          showZoom ? "opacity-0" : "opacity-100"
        }`}
        style={{ pointerEvents: "none" }}
      />
      {showZoom && (
        <div
          className="absolute inset-0 w-full h-full pointer-events-none bg-white"
          style={{
            backgroundImage: `url(${src})`,
            backgroundPosition: `${position.x}% ${position.y}%`,
            backgroundSize: "200%",
            backgroundRepeat: "no-repeat",
            backgroundOrigin: "content-box",
          }}
        />
      )}
    </div>
  );
};

// --- Hero Section ---
const HeroSection = () => (
  <div className="relative w-full h-[40vh] lg:h-[90vh] bg-black overflow-hidden group">
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <video
        className="w-full h-full object-cover pointer-events-none"
        src="/Video/vs901.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
    <div className="absolute inset-0 bg-black/30"></div>
  </div>
);

// --- Section One (Original Content) ---
const SectionOne = () => {
  return (
    <div className="w-full bg-white pt-24 pb-2 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 mb-12">
        <div className="mb-8 lg:mb-12">
          <span className="text-[10px] font-extrabold text-gray-900 tracking-[0.2em] uppercase pb-1">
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
              The innovative dual-core system allows for independent control of
              back and hip mechanisms, creating a seamless and synchronized
              full-body massage experience.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-0 flex justify-center">
        <div className="relative w-full md:w-11/12 lg:w-full lg:max-w-7xl h-[130px] md:h-[450px] lg:h-[400px] overflow-hidden ">
          <div
            className="w-full h-[130px] md:h-[450px] lg:h-[400px] bg-contain lg:bg-cover bg-center"
            style={{
              backgroundImage: 'url("/Products/VS901/cutout-1.jpg")',
            }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Section Two (Original Content) ---
const SectionTwo = () => {
  return (
    <div className="w-full bg-white overflow-hidden font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full lg:w-1/3 flex flex-col justify-center">
          <p className="text-gray-500 text-xs lg:text-sm uppercase tracking-[0.15em] mb-5 font-bold">
            Flexible Track
          </p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
            Deep Fit, Deep Stretch.
          </h3>
          <p className="text-gray-500 text--[11px] leading-relaxed tracking-wide uppercase max-w-sm font-medium">
            The flexible track adapts to the curvature of your spine, allowing
            for a deeper stretch and more effective massage that reaches every
            contour of your body.
          </p>
        </div>

        <div className="w-full lg:w-[35rem] pb-5 relative h-[10rem] md:h-[500px] lg:h-[300px] ">
          <div
            className="w-full h-full bg-cover ml-0 lg:ml-52"
            style={{
              backgroundImage: 'url("/Products/VS901/cutout22.png")',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// --- Section Three (Auto Programs - From Vs984) ---
const SectionThree = () => {
  return (
    <div className="w-full bg-white pt-16 pb-12 font-sans border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col items-center">
        <div className="w-full max-w-2xl mb-10 flex justify-center">
          <img
            src="/Products/VS901/section3.jpg"
            alt="Auto Programs Massage Chair"
            className="w-full h-auto object-contain max-h-[200px] lg:max-h-[500px]"
          />
        </div>

        <div className="text-center max-w-3xl">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Heated lumbar area with massage for extra comfort.
          </h2>
          <p className="text-gray-500 text-xs md:text-lg leading-relaxed uppercase tracking-wide max-w-2xl mx-auto">
            The lumbar part can be opened to warm up, with the full wrap design
            of the airbag, can better lock the heal in the whole body flow,
            massage experience is better.
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Section Five (Full Body Care - From Vs984) ---
const SectionFive = () => {
  return (
    <div className="w-full bg-white py-10 lg:py-24 font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-10 lg:py-20 relative min-h-[400px] flex flex-col lg:block">
        {/* Top Left Text */}
        <div className="lg:absolute lg:top-0 lg:left-6 xl:left-20 z-10 text-center lg:text-left mb-8 lg:mb-0">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            Full-Body Care
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-full lg:max-w-[200px] leading-snug mx-auto lg:mx-0">
            Intensive multi-zone therapy from head to toe
          </p>
        </div>

        {/* Center Image */}
        <div className="w-full flex justify-center items-center py-4 lg:py-20 lg:absolute lg:inset-0 pointer-events-none">
          <img
            src="/Products/VS901/section5.jpg"
            alt="Unique Massage Lounger"
            className="w-full max-w-md lg:max-w-xl object-contain"
          />
        </div>

        {/* Bottom Right Text */}
        <div className="lg:absolute lg:bottom-0 lg:right-6 xl:right-20 z-10 text-center lg:text-left mt-8 lg:mt-0">
          <p className="text-gray-500 text-xs md:text-lg leading-relaxed max-w-full lg:max-w-[280px] ml-auto mr-auto lg:ml-auto lg:mr-0 lg:text-right">
            Head-to-neck relief,
            <br />
            Shoulder & back massage,
            <br />
            Waist and hip support,
            <br />
            Thigh stretching comfort
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Interactive Features (Simplified for 901) ---
const InteractiveFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      id: "01",
      title: "Product Overview",
      points: [
        "The VS 901 Supreme Hybrid Massage Chair is a revolution in relaxation technology.",
        "It combines an intellectual dual-core mechanism with synchronised massage therapy.",
        "Every inch of this chair is designed to conform to the human body.",
        "Providing deep tissue relief and comprehensive comfort.",
      ],
    },
    {
      id: "02",
      title: "Special Features",
      points: [
        "Intellectual Dual Core Mechanism",
        "Synchronised Massage Therapy",
        "Zero Gravity Recline",
        "AI Body Scanning",
        "Heated Rollers (Jade Stone)",
      ],
    },
    {
      id: "03",
      title: "Technical Features",
      points: [
        "Packing dimensions in cms : 150 x 80 x 100",
        "Upright size : 1420 x 766 x 930",
        "Side Panel: 1640 x 755 x 530",
        "Gross weight : 107 Kg",
        "Input voltage : 220-240V",
        "Power : 150W",
      ],
      hasDisclaimer: true,
    },
  ];

  return (
    <div className="w-full bg-white font-sans py-12">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16">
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

        <div className="bg-[#efefef] p-8 md:p-16 min-h-[450px]">
          <div className="max-w-4xl animate-fadeIn">
            <h2 className="text-xl md:text-2xl font-bold text-gray-700 mb-10">
              {features[activeTab].title}
            </h2>
            <div className="space-y-6">
              {features[activeTab].points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <Star className="w-4 h-4 mt-1 flex-shrink-0 fill-gray-500 text-gray-500" />
                  <p className="text-[14px] md:text-[16px] leading-relaxed text-gray-600 font-semibold">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Section Four (Thai Spa - From Vs984) ---
const SectionFour = () => {
  return (
    <div className="w-full bg-white py-20 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            Thai Spa–Inspired Leg Therapy
          </h2>
          <p className="text-gray-500 text-sm md:text-lg mb-4 leading-relaxed font-normal">
            Complete knee, leg, and foot relaxation
          </p>
          <p className="text-gray-500 text-sm md:text-base leading-7 max-w-lg mb-4">
            Advanced airbags and rollers work together to deliver a soothing,
            spa-like massage experience.
          </p>
          <ul className="text-gray-500 text-sm md:text-base leading-7 space-y-2">
            <li>• Knee and thigh airbag massage</li>
            <li>• Deep calf and foot roller kneading</li>
            <li>• Sole and heel fatigue relief</li>
          </ul>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="/Products/VS901/section4.jpg"
            alt="Manual Massage Techniques"
            className="w-full h-80 lg:h-[30rem] max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

// --- Section Six (Zero Gravity - From Vs984) ---
const SectionSix = () => {
  return (
    <div className="w-full bg-white py-10 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            Zero Gravity Experience
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10 leading-tight">
            Floating Relaxation
          </h2>
          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            Experience weightless comfort with a zero-gravity reclining angle
            that elevates legs and aligns the spine, reducing pressure and
            enhancing full-body relaxation.
          </p>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src="/Products/VS901/section6.jpg"
            alt="Zero Gravity Massage Chair"
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

// --- Image Gallery Slider ---
const ImageGallerySlider = () => {
  const galleryImages = [
    "/Products/VS901/slide1.jpg",
    "/Products/VS901/slide2.jpg",
    "/Products/VS901/slide3.jpg",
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
        <div className="relative group overflow-hidden rounded-lg border border-white/10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[radial-gradient(circle,_rgba(150,150,150,0.25)_0%,_transparent_70%)] blur-3xl pointer-events-none z-0"></div>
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

// --- Main Vs901 Component ---
const Vs901 = () => {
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
        price: 320000,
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
        price: 320000,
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
          {/* Images Column */}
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
                    <ZoomableImage src={img} alt={`Product view ${idx}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Thumbnails */}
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

            {/* Video Thumbnails */}
            {/* <div className="flex gap-6 overflow-x-auto pb-2 px-2">
              {product.videos.map((vid) => (
                <div
                  key={vid.id}
                  className="flex flex-col items-center cursor-pointer flex-shrink-0 w-44 group"
                  onClick={() => setSelectedVideo(vid.videoSrc)}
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
            </div>*/}
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 pt-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.title}
            </h1>

            {/* Social Share */}
            {/* <div className="flex items-center space-x-3 mb-8">
              <span className="text-xs font-bold text-gray-500 uppercase">
                Share
              </span>
              <div className="flex space-x-2 text-white">
                <button className="bg-[#ea4335] w-6 h-6 rounded-full flex items-center justify-center">
                  <Mail size={12} />
                </button>
                <button className="bg-[#3b5998] w-6 h-6 rounded-full flex items-center justify-center">
                  <Facebook size={12} />
                </button>
                <button className="bg-[#25d366] w-6 h-6 rounded-full flex items-center justify-center">
                  <Share2 size={12} />
                </button>
                <button className="bg-black w-6 h-6 rounded-full flex items-center justify-center">
                  <Twitter size={12} />
                </button>
              </div>
            </div> */}

            {/* Price Block */}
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
                    className="h-6 object-contain"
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

            {/* Warranty Tag */}
            <div className="flex items-start gap-6 mb-12 border-t border-gray-100 pt-8">
              <img
                src="/warranty/2year.png"
                className="w-24 h-20"
                alt="warranty tag"
              />
              <p className="text-sm lg:text-base text-gray-700 leading-5 tracking-tight pt-2">
                2 Years On-Site Doorstep Warranty
              </p>
            </div>

            {/* Colors */}
            <div className="flex justify-start space-x-16 mb-10 ml-4">
              {product.colors.map((c, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <div className="w-20 h-20 mb-3">
                    <img
                      src={c.img}
                      alt={c.name}
                      className="w-full h-full object-contain transform group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <span className="text-xs font-bold text-gray-800 uppercase">
                    {c.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={loading || buyNowLoading}
                  className={`flex-1 flex items-center justify-center space-x-2 border border-zinc-900 bg-white py-4 text-xs font-bold uppercase text-zinc-900 hover:bg-zinc-900 transition-colors tracking-widest ${loading || buyNowLoading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <Spinner size="sm" color="text-zinc-900" />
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
                  className={`flex-1 flex items-center justify-center space-x-2 border border-transparent bg-linear-to-r from-zinc-900 to-zinc-900 text-white py-4 text-xs font-bold uppercase hover:shadow-lg transition-all tracking-widest ${loading || buyNowLoading ? "opacity-70 cursor-not-allowed" : ""}`}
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
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <InteractiveFeaturesSection />
      <ImageGallerySlider />
      <ReviewRating/>
      <Banner />
      {/* <TestimonialsSection /> */}

      {/* Video Modal */}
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

export default Vs901;
