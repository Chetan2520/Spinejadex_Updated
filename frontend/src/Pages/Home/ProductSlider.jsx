import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Register ScrollToPlugin and ScrollTrigger
gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const products = [
  {
    id: 1,
    title: "Explore VS-989",
    description: "Synchronizes massage with intellectual dual core.",
    image: "/Products/Vs-989/main.jpg",
    link: "/products/vs-989", // Add link
  },
  {
    id: 2,
    title: "Explore  VS-901",
    description: "VS 901 Supreme Hybrid Massage Chair",
    image: "/Products/VS901/VS-9011.webp",
    link: "/products/vs-901", // Add link
  },
  {
    id: 3,
    title: "Explore VS-372",
    description: "SMART WIRELESS CHARGING",
    image: "/Products/Vs-372/main.webp",
    link: "/products/vs-372", // Add link
  },
  {
    id: 4,
    title: "Foot Massager",
    description: "Easy One-Touch Intelligent Controls",
    image: "/Products/Leg-massager/c20/main.jpg",
    link: "http://localhost:5173/products/c-20", // Add link
  },
  {
    id: 5,
    title: "Eye Massager",
    description: "Advanced Digital Display Panel",
    image: "/Products/massager/eyeMassager/main.JPG",
    link: "/products/eye-massager", // Add link
  },
];

const ProductSlider = () => {
  const scrollContainerRef = useRef(null);
  const cardRefs = useRef([]);
  // const isHovered = useRef(false); // Removed unused ref if not needed for other logic, but kept in original code so leaving implicitly or removing if cleaning up. The user didn't ask to clean up, but I'll leave it in the full file context if I were rewriting the whole thing. Here I am replacing top part.
  const isHovered = useRef(false);
  const navigate = useNavigate(); // Initialize useNavigate

  useGSAP(
    () => {
      // --- 1. Entrance Animation (ScrollTrigger) ---
      const cards = cardRefs.current.filter(Boolean); // Ensure no null refs
      const container = scrollContainerRef.current;

      if (cards.length > 0 && container) {
        // Clear any existing GSAP configurations to avoid conflicts
        gsap.killTweensOf(cards);

        // Set initial state to avoid flash of unstyled content
        gsap.set(cards, {
          opacity: 0,
          x: (index) => (index % 2 === 0 ? -100 : 100), // Alternating start positions
        });

        // Animate all cards when the container enters the viewport
        gsap.to(cards, {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container, // Trigger based on the container's position
            start: "top 75%", // Start when top of container is 75% down the viewport
            toggleActions: "play none none none", // Play once
            // markers: true, // Uncomment for debugging
          },
        });
      }

      // --- 2. Hover Animations (GSAP) ---
      cardRefs.current.forEach((card) => {
        if (!card) return;
        const img = card.querySelector(".product-img");
        const btn = card.querySelector(".know-more-btn");

        card.addEventListener("mouseenter", () => {
          gsap.to(img, { scale: 1.1, duration: 0.5, ease: "power2.out" });
          gsap.to(btn, {
            backgroundColor: "#333",
            color: "#fff",
            borderColor: "#333",
            duration: 0.3,
          });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
          gsap.to(btn, {
            backgroundColor: "transparent",
            color: "#333",
            borderColor: "#e5e7eb",
            duration: 0.3,
          });
        });
      });
    },
    { scope: scrollContainerRef },
  );

  // --- 3. Scroll Handler ---
  const handleScroll = (direction) => {
    // Removed isAuto param
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth = 350; // Approx card width
    const gap = 24; // Gap between cards (gap-6 = 24px)
    const scrollAmount = cardWidth + gap;

    const currentScroll = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    let targetScroll;

    if (direction === "left") {
      targetScroll = Math.max(0, currentScroll - scrollAmount);
    } else {
      targetScroll = Math.min(maxScroll, currentScroll + scrollAmount);
    }

    gsap.to(container, {
      scrollTo: { x: targetScroll },
      duration: 0.8,
      ease: "power3.inOut",
    });
  };

  const handleCardClick = (link) => {
    navigate(link);
    window.scrollTo(0, 0); // Optional: scroll to top on navigation
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center py-12 font-sans overflow-hidden">
      {/* Hide Scrollbar Style Injection */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>

      {/* Top Section */}
      <div className="w-full max-w-7xl px-6 md:px-8 mb-8">
        <div className="w-full border-t border-gray-300 mb-3"></div>
        <div className="flex justify-between items-center text-[11px] text-gray-500 uppercase font-semibold tracking-widest">
          <span>SEC.</span>
          <span className="text-black font-bold">•</span>
        </div>
      </div>

      {/* Heading */}
      <div className="w-full max-w-7xl px-6 md:px-8 mb-12">
        <h2 className="text-[#222] text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
          Discover SpineJadex Here
        </h2>
      </div>

      {/* Slider Wrapper */}
      <div
        className="relative w-full max-w-[1400px] px-0 md:px-8 group"
        onMouseEnter={() => (isHovered.current = true)}
        onMouseLeave={() => (isHovered.current = false)}
      >
        {/* Left Button (Visible on Desktop) */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-4 hidden md:flex items-center justify-center border border-gray-100 hover:bg-black hover:text-white transition-all duration-300 transform active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex gap-6 overflow-x-auto snap-x snap-mandatory py-10 px-6 md:px-4"
          style={{ scrollBehavior: "smooth" }} // Fallback for native smooth scroll
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              ref={(el) => (cardRefs.current[index] = el)}
              onClick={() => handleCardClick(product.link)} // Add click handler
              className="snap-center shrink-0 w-[85vw] sm:w-[350px] bg-white border border-gray-200 p-8 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all duration-500 rounded-xl cursor-pointer relative top-0 hover:-top-2"
            >
              {/* Image Area */}
              <div className="h-56 w-full mb-8 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gray-50 rounded-full scale-0 transition-transform duration-500 group-hover:scale-100 -z-10"></div>
                <img
                  src={product.image}
                  alt={product.title}
                  className="product-img h-full w-auto object-contain mix-blend-multiply transition-transform"
                />
              </div>

              {/* Text Area */}
              <h3 className="text-xl text-[#222] font-serif font-bold mb-3">
                {product.title}
              </h3>

              <p className="text-sm text-gray-500 mb-8 leading-relaxed max-w-[250px]">
                {product.description}
              </p>

              {/* Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(product.link);
                }}
                className="know-more-btn px-8 py-3 border border-gray-200 text-[#333] text-[10px] font-bold uppercase tracking-[0.2em] transition-all rounded-sm"
              >
                Know More
              </button>
            </div>
          ))}

          {/* Spacer for end of scroll on mobile */}
          <div className="w-4 shrink-0 md:hidden"></div>
        </div>

        {/* Right Button (Visible on Desktop) */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-4 hidden md:flex items-center justify-center border border-gray-100 hover:bg-black hover:text-white transition-all duration-300 transform active:scale-95"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default ProductSlider;
