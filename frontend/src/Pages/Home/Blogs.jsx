import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Sample Data
const blogPosts = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1611769423596-698ff0ed299f?w=600&auto=format&fit=crop&q=60",
    footerTitle: "Investing in a Full Body Massage Chair: What to Expect",
    category: "Massage Chairs",
    date: "27-06-2025",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1611769446369-d2895c2fcc91?w=600&auto=format&fit=crop&q=60",
    footerTitle: "5 Signs You Need a Massage Chair in Your Routine",
    category: "Massage Chairs",
    date: "20-06-2025",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1611769446316-c4b0ac90ed6d?w=600&auto=format&fit=crop&q=60",
    footerTitle: "Replacing Spa Visits with Massage Chairs",
    category: "Massage Chairs",
    date: "11-06-2025",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1611769446316-c4b0ac90ed6d?w=600&auto=format&fit=crop&q=60",
    footerTitle: "The Science Behind Zero Gravity Massage",
    category: "Technology",
    date: "05-06-2025",
  },
];

export default function PremiumBlogSlider() {
  const sliderRef = useRef(null);
  const containerRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isEnd, setIsEnd] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);

  // Initial Entrance Animation ( GSAP Context for safety in React)
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".slider-card",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%", // Animates when top of section hits 80% of viewport
          },
        },
      );
    }, containerRef);
    return () => ctx.revert(); // Cleanup
  }, []);

  // --- Logic to calculate bounds based on real DOM elements ---
  const checkBounds = (newIndex) => {
    if (!sliderRef.current || !containerRef.current) return;

    const cards = sliderRef.current.children;
    if (cards.length === 0) return;

    const containerWidth = containerRef.current.offsetWidth;
    const cardWidth = cards[0].offsetWidth;
    // Read the actual CSS gap (defaults to 32px if fails)
    const gap =
      parseFloat(window.getComputedStyle(sliderRef.current).gap) || 32;

    // How much we will have moved total
    const totalMoveDistance = newIndex * (cardWidth + gap);

    // Total width of all content combined
    const totalContentWidth =
      cards.length * cardWidth + (cards.length - 1) * gap;

    // The maximum allowed scroll distance before hitting right edge
    const maxScrollAllowed = totalContentWidth - containerWidth;

    setIsBeginning(newIndex <= 0);
    // Allow a tiny buffer (5px) for calculation rounding errors
    setIsEnd(totalMoveDistance >= maxScrollAllowed - 5);
  };

  const moveSlider = (newIndex) => {
    if (!sliderRef.current || sliderRef.current.children.length === 0) return;

    const cards = sliderRef.current.children;
    const cardWidth = cards[0].offsetWidth;
    const gap =
      parseFloat(window.getComputedStyle(sliderRef.current).gap) || 32;

    // GSAP Animation for smooth sliding
    gsap.to(sliderRef.current, {
      x: -(newIndex * (cardWidth + gap)),
      duration: 0.8,
      ease: "power4.inOut",
    });

    setCurrentIndex(newIndex);
    checkBounds(newIndex);
  };

  const slideNext = () => {
    if (!isEnd) {
      moveSlider(currentIndex + 1);
    }
  };

  const slidePrev = () => {
    if (!isBeginning) {
      moveSlider(currentIndex - 1);
    }
  };

  // Handle Resize: Recalculate position if screen size changes
  useEffect(() => {
    const handleResize = () => {
      // Force a re-move to the current index to adjust for new width/gaps
      moveSlider(currentIndex);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]); // Dependency on currentIndex ensures we stay focused on the right card after resize

  return (
    <div className="bg-[#111] py-20 px-4 sm:px-12 w-full font-sans text-white overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Header & Controls */}
      <div className="max-w-[1400px] w-full mx-auto flex flex-col md:flex-row justify-between items-center mb-12 px-4 gap-6">
        <h2 className="text-[32px] md:text-[50px] font-bold text-[#e5e5e5] tracking-widest select-none text-center md:text-left">
          LATEST BLOGS
        </h2>

        {/* Slider Controls */}
        <div className="flex gap-4">
          <button
            onClick={slidePrev}
            disabled={isBeginning}
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border border-white/10 transition-all duration-300 ${
              isBeginning
                ? "bg-white/5 text-gray-600 cursor-not-allowed"
                : "bg-white text-black hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            }`}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={slideNext}
            disabled={isEnd}
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border border-white/10 transition-all duration-300 ${
              isEnd
                ? "bg-white/5 text-gray-600 cursor-not-allowed"
                : "bg-white text-black hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Slider Window Container */}
      <div
        ref={containerRef}
        className="w-full max-w-[1400px] mx-auto overflow-hidden px-2 md:px-4 py-10"
      >
        {/* Moving Track */}
        {/* Added will-change-transform for performance hint to browser */}
        <div
          ref={sliderRef}
          className="flex gap-6 md:gap-8 w-max will-change-transform"
        >
          {blogPosts.map((post) => (
            // RESPONSIVE WIDTHS:
            // Mobile: w-[85vw] (85% of viewport width - allows peeking of next card)
            // Tablet/Desktop: w-[350px] up to w-[400px]
            <div
              key={post.id}
              className="slider-card group flex flex-col w-[85vw] sm:w-[350px] md:w-[400px] flex-shrink-0 cursor-pointer"
            >
              {/* THE CARD: White Box */}
              <div className="relative bg-white rounded-3xl p-6 md:p-8 h-[350px] md:h-[450px] flex items-center justify-center transition-transform duration-500 ease-out hover:-translate-y-3 shadow-2xl">
                {/* Image Inside - FIXED: Removed mix-blend-multiply */}
                <img
                  src={post.image}
                  alt="Blog Visual"
                  className="w-full h-full object-contain transition-all duration-700 group-hover:scale-105 group-hover:rotate-1"
                />

                {/* The "Speech Bubble" Tail - Pure CSS Shape */}
                <div
                  className="absolute -bottom-[20px] right-[30px] md:right-[40px] w-0 h-0 
                  border-l-[20px] md:border-l-[25px] border-l-transparent
                  border-t-[20px] md:border-t-[25px] border-t-white
                  border-r-[20px] md:border-r-[25px] border-r-transparent
                  drop-shadow-lg z-20"
                ></div>
              </div>

              {/* Footer Text */}
              <div className="mt-8 px-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                <h4 className="text-white font-bold text-lg md:text-xl leading-snug mb-3 line-clamp-2 group-hover:text-blue-200 transition-colors">
                  {post.footerTitle}
                </h4>
                <div className="flex justify-between items-center text-[10px] md:text-xs text-gray-400 uppercase tracking-widest font-medium border-t border-gray-800 pt-4 mt-2">
                  <span className="bg-white/10 px-2 py-1 rounded">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
