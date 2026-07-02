import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import products from "../../data/products"; // Import the central data
import { ProductSkeleton, Spinner } from "../../Components/Loader";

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
import Reviews from "../../Pages/Home/Reviews";

// --- NEW ZOOM COMPONENT ---
// Ye component mouse hover par image ko zoom karke dikhata hai
const ZoomableImage = ({ src, alt }) => {
  const [zoomStyle, setZoomStyle] = useState({
    transformOrigin: "center center",
    transform: "scale(1)",
  });

  const handleMouseMove = (e) => {
    // Disable zoom on small screens if needed, or rely on hover behavior
    // For simplicity, we keep the logic but ensure layout doesn't break
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2.5)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: "center center",
      transform: "scale(1)",
    });
  };

  return (
    <div
      className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden cursor-crosshair flex justify-center items-center bg-gray-50"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-full object-contain transition-transform duration-100 ease-out"
        style={{ ...zoomStyle, pointerEvents: "none" }}
      />
    </div>
  );
};

// --- Hero Section ---
// const HeroSection = ({ heroData }) => {
//   if (!heroData) return null;

//   if (heroData.type === "video") {
//     return (
//       <div className="relative w-full h-[40vh] lg:h-[90vh] bg-black overflow-hidden group">
//         <div className="absolute inset-0 w-full h-full overflow-hidden">
//           <iframe
//             className="w-full h-full scale-[1.35] pointer-events-none"
//             src={heroData.src}
//             title="Hero Video"
//             frameBorder="0"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//             style={{ pointerEvents: "none" }}
//           ></iframe>
//         </div>
//         <div className="absolute inset-0 bg-black/30"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative w-full h-[40vh] lg:h-[90vh] bg-black overflow-hidden group">
//       <img
//         src={heroData.src}
//         alt="Hero"
//         className="w-full h-full object-cover"
//       />
//     </div>
//   );
// };

// --- Top Technology Section ---
const SectionOne = ({ data }) => {
  if (!data) return null;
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
              {data.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              {data.title}
            </h2>
          </div>

          <div className="max-w-md lg:text-right pb-1">
            <p className="text-[11px] text-gray-500 leading-6 font-medium tracking-wide uppercase">
              {data.description}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-0 flex justify-center">
        <div className="relative w-full md:w-11/12 lg:w-full lg:max-w-7xl h-[106px] md:h-[450px] lg:h-[270px] overflow-hidden ">
          <div
            className="w-full h-[106px] md:h-[450px] lg:h-[300px] bg-cover lg:bg-cover bg-center "
            style={{
              backgroundImage: `url("${data.image}")`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

// --- Bottom Technology Section ---
const SectionTwo = ({ data }) => {
  if (!data) return null;
  return (
    <div className="w-full bg-white overflow-hidden font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full lg:w-1/3 flex flex-col justify-center">
          <p className="text-gray-500 text-xs lg:text-sm uppercase tracking-[0.15em] mb-5 font-bold">
            {data.subtitle}
          </p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
            {data.title}
          </h3>
          <p className="text-gray-500 text-[11px] leading-relaxed tracking-wide uppercase max-w-sm font-medium">
            {data.description}
          </p>
        </div>

        <div className="w-full lg:w-140 pb-5 relative h-40 md:h-[500px] lg:h-[300px] ">
          <div
            className="w-full h-full bg-cover ml-0 lg:ml-52"
            style={{
              backgroundImage: `url("${data.image}")`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

// --- Auto Programs Section ---
const SectionThree = ({ data }) => {
  if (!data) return null;
  return (
    <div className="w-full bg-white pt-16 pb-12 font-sans border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col items-center">
        {/* Image */}
        <div className="w-full max-w-2xl mb-10 flex justify-center">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-auto object-contain max-h-[200px] lg:max-h-[500px]"
          />
        </div>

        {/* Content */}
        <div className="text-center max-w-3xl">
          <p className="text-gray-500 text-sm mb-3 font-medium">
            {data.subtitle}
          </p>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            {data.title}
          </h2>

          <p className="text-gray-500 text-xs md:text-lg leading-relaxed tracking-wide max-w-2xl mx-auto">
            {data.description}
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Manual Massage Techniques Section ---
const SectionFour = ({ data }) => {
  if (!data) return null;
  return (
    <div className="w-full bg-white py-20 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            {data.title}
          </h2>

          <p className="text-gray-500 text-sm md:text-lg mb-4 leading-relaxed font-normal">
            {data.subtitle}
          </p>

          <p className="text-gray-500 text-sm md:text-base leading-7 max-w-lg mb-4">
            {data.description}
          </p>

          {data.list && (
            <ul className="text-gray-500 text-sm md:text-base leading-7 space-y-2">
              {data.list.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-80 lg:h-120 max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

// --- EXACT IMAGE SECTION (UNIQUE SECTION) ---
// --- EXACT IMAGE SECTION (UNIQUE SECTION) ---
const SectionFive = ({ data }) => {
  if (!data) return null;
  return (
    <div className="w-full bg-white font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-10 lg:py-20 relative min-h-[400px] md:min-h-[600px] flex flex-col lg:block">
        {/* Top Left Text */}
        <div className="lg:absolute lg:top-0 lg:left-6 xl:left-20 z-10 text-center lg:text-left mb-8 lg:mb-0">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            {data.title}
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-full lg:max-w-[260px] leading-snug mx-auto lg:mx-0">
            {data.subtitle}
          </p>
        </div>

        {/* Center Image */}
        <div className="w-full flex justify-center items-center py-4 lg:py-20 lg:absolute lg:inset-0 pointer-events-none">
          <img
            src={data.image}
            alt={data.title}
            className="w-full max-w-md lg:max-w-xl object-contain"
          />
        </div>

        {/* Bottom Right Text */}
        {data.bottomText && (
          <div className="lg:absolute lg:bottom-0 lg:right-6 xl:right-20 z-10 text-center lg:text-right mt-8 lg:mt-0">
            <p
              className="text-gray-500 text-xs md:text-lg leading-relaxed max-w-full lg:max-w-[320px] ml-auto mr-auto lg:mr-0"
              dangerouslySetInnerHTML={{ __html: data.bottomText }}
            ></p>
          </div>
        )}
      </div>
    </div>
  );
};

const SectionSix = ({ data }) => {
  if (!data) return null;
  return (
    <div className="w-full bg-white py-10 lg:py-28 font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            {data.subtitle}
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-10 leading-tight">
            {data.title}
          </h2>

          <p className="text-gray-500 text-sm md:text-lg mb-6 leading-relaxed font-normal">
            {data.description}
          </p>

          {data.subDescription && (
            <p className="text-gray-500 text-sm md:text-base leading-7 max-w-lg">
              {data.subDescription}
            </p>
          )}
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          <img
            src={data.image}
            alt={data.title}
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

const InteractiveFeaturesSection = ({ features }) => {
  if (!features || features.length === 0) return null;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full bg-white font-sans py-12">
      <div className="max-w-[1440px] mx-auto px-4 md:px-16">
        {/* Responsive Tab Headers */}
        <div className="flex flex-row overflow-x-auto no-scrollbar border-b border-gray-100">
          {features.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(index)}
              className={`flex-1 min-w-[140px] py-5 px-4 text-center text-[10px] lg:text-[13px] font-bold uppercase tracking-wider transition-all duration-300 ${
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
            <h2 className="text-sm md:text-2xl font-bold text-gray-700 mb-10">
              {features[activeTab].title}
            </h2>

            {/* List of Points with Star Icons */}
            <div className="space-y-6">
              {features[activeTab].points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <Star className="w-4 h-4 mt-1 shrink-0 fill-gray-500 text-gray-500" />
                  <p className="text-xs md:text-[16px] leading-relaxed text-gray-600 font-semibold">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* Disclaimer Section */}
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

const ImageGallerySlider = ({ galleryImages }) => {
  if (!galleryImages || galleryImages.length === 0) return null;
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[radial-gradient(circle,rgba(150,150,150,0.25)_0%,transparent_70%)] blur-3xl pointer-events-none z-0"></div>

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

// --- Main Product Page ---
const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const { fetchCartCount } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = products.find((p) => p.slug === slug);
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      // Fallback or error handling
      setProduct(products.find((p) => p.slug === "vs-989")); // Default for now
    }
  }, [slug]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paymentOption, setPaymentOption] = useState("full");

  const [loading, setLoading] = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);

  if (!product) return <ProductSkeleton />;

  // --- Real Logic for Cart ---
  const handleAddToCart = async () => {
    const storedToken = localStorage.getItem("token") || token;
    if (!storedToken) {
      toast.error("Please login first to add items to cart!");
      navigate("/login");
      return Promise.resolve(false); // Signal failure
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

      let price = parseInt(product.price.replace(/[^0-9]/g, ""));
      let title = product.name;

      if (paymentOption === "partial") {
        price = price / 2;
        title = `${product.name} (50% Advance)`;
      }

      const productData = {
        productId: product.id,
        title: title,
        price: price,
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
      const msg =
        error.response?.data?.message ||
        "Failed to add to cart. Please try again.";
      toast.error(msg);
      setLoading(false);
      return Promise.resolve(false); // Signal failure
    }
  };

  const handleBuyNow = async () => {
    setBuyNowLoading(true);
    // Reuse logic but prevent double toasts if possible, or just accept it
    const storedToken = localStorage.getItem("token") || token;

    // Quick token check duplicate from addToCart to avoid loading state if not logged in
    if (!storedToken) {
      toast.error("Please login first to buy!");
      navigate("/login");
      setBuyNowLoading(false);
      return;
    }

    // We manually trigger add to cart logic here, but avoiding the state variable 'loading' conflict
    try {
      // Artificial delay to show loader
      await new Promise((resolve) => setTimeout(resolve, 800));

      const config = {
        headers: {
          Authorization: `Bearer ${storedToken}`,
          "Content-Type": "application/json",
        },
      };

      let price = parseInt(product.price.replace(/[^0-9]/g, ""));
      let title = product.name;

      if (paymentOption === "partial") {
        price = price / 2;
        title = `${product.name} (50% Advance)`;
      }

      const productData = {
        productId: product.id,
        title: title,
        price: price,
        image: product.images[0],
      };

      const apiUrl = import.meta.env.VITE_API_URL;
      await axios.post(`${apiUrl}/cart/add`, productData, config);
      fetchCartCount();

      // Success
      setBuyNowLoading(false);
      navigate("/checkout");
    } catch (error) {
      console.error(error);
      const msg =
        error.response?.data?.message || "Failed to process. Please try again.";
      toast.error(msg);
      setBuyNowLoading(false);
    }
  };

  return (
    <div className="font-sans bg-white text-gray-800">
      <Toaster position="top-center" reverseOrder={false} />

      {/* <HeroSection heroData={product.hero} /> */}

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
          </div>

          <div className="lg:col-span-5 pt-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            <div className="flex flex-row justify-between items-start mb-0">
              <div className="flex-1 pr-4">
                <div className="text-4xl font-normal text-gray-600 mb-2">
                  {product.price}
                </div>
                {/* <div className="inline-block bg-green-600 text-white text-[10px] font-bold px-2 py-1 mb-2 rounded-sm uppercase">
                  You Save {product.savings}
                </div>
                <div className="text-sm text-gray-500 font-medium">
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

            {/* <div className="mb-10 space-y-4 pl-1">
              <label
                className={`flex items-center cursor-pointer p-4 border rounded-xl transition-all ${
                  paymentOption === "full"
                    ? "border-black bg-gray-50 ring-1 ring-black"
                    : "border-gray-200 hover:border-black"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border mr-4 flex items-center justify-center ${
                    paymentOption === "full"
                      ? "border-black"
                      : "border-gray-400"
                  }`}
                >
                  {paymentOption === "full" && (
                    <div className="w-3 h-3 bg-black rounded-full" />
                  )}
                </div>
                <input
                  type="radio"
                  className="hidden"
                  checked={paymentOption === "full"}
                  onChange={() => setPaymentOption("full")}
                />
                <div className="flex flex-col">
                  <span
                    className={`text-sm font-bold ${
                      paymentOption === "full" ? "text-black" : "text-gray-600"
                    }`}
                  >
                    Pay Full Amount
                  </span>
                  <span className="text-xs text-gray-500">
                    Get extra 5% off on prepaid orders
                  </span>
                </div>
              </label>

              <label
                className={`flex items-center cursor-pointer p-4 border rounded-xl transition-all ${
                  paymentOption === "partial"
                    ? "border-black bg-gray-50 ring-1 ring-black"
                    : "border-gray-200 hover:border-black"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border mr-4 flex items-center justify-center ${
                    paymentOption === "partial"
                      ? "border-black"
                      : "border-gray-400"
                  }`}
                >
                  {paymentOption === "partial" && (
                    <div className="w-3 h-3 bg-black rounded-full" />
                  )}
                </div>
                <input
                  type="radio"
                  className="hidden"
                  checked={paymentOption === "partial"}
                  onChange={() => setPaymentOption("partial")}
                />
                <div className="flex flex-col">
                  <span
                    className={`text-sm font-bold ${
                      paymentOption === "partial"
                        ? "text-black"
                        : "text-gray-600"
                    }`}
                  >
                    Pay 50% Advance
                  </span>
                  <span className="text-xs text-gray-500">
                    Pay balance on delivery (COD)
                  </span>
                </div>
              </label>
            </div> */}

            {/* Color Variants - only if defined */}
            {product.config?.hasColorVariants && product.colors && (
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
            )}

            {product.warranty && (
              <div className="flex items-start gap-6 mb-12 border-t border-gray-100 pt-8">
                <img
                  src={product.warranty.image}
                  className="w-24 h-20 object-contain"
                  alt="warranty tag"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = "none";
                  }}
                />
                <p className="text-sm lg:text-base text-gray-500 leading-5 tracking-tight pt-2">
                  {product.warranty.text}
                </p>
              </div>
            )}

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

      {/* Dynamic Sections */}
      <SectionOne data={product.sections?.one} />
      <SectionTwo data={product.sections?.two} />
      <SectionThree data={product.sections?.three} />
      <SectionFour data={product.sections?.four} />
      <SectionFive data={product.sections?.five} />
      <SectionSix data={product.sections?.six} />

      <InteractiveFeaturesSection features={product.features} />

      <ImageGallerySlider galleryImages={product.gallery} />

      {/* <TestimonialsSection /> */}
      <Reviews />
      <Banner />
    </div>
  );
};

export default ProductDetail;
