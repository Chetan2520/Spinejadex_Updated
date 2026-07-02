import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Data for the cards
const testimonials = [
  {
    id: 1,
    name: "Dr. Azhar",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 2,
    name: "Mr. Bakshani",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 3,
    name: "Mrs. Mona",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 4,
    name: "Dr. Gulrez Sheikh",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 5,
    name: "Mr. Abhilash Yadhav",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 6,
    name: "Dr. Pratibha",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 7,
    name: "Mr. Shashank",
    title: "SpineJadexMassage Chair",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 8,
    name: "Ajay",
    title: "Relax N Go",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 9,
    name: "Sgs Mall",
    title: "Relax N Go",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    id: 10,
    name: "Amritsar Airport",
    title: "Relax N Go",
    image:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=400&h=400",
  },
];

const TestimonialsSection = () => {
  const [currentColumnIndex, setCurrentColumnIndex] = useState(0);
  const sliderRef = useRef(null);
  const titleRef = useRef(null);
  const containerRef = useRef(null);

  // Group data into pairs (Top Card & Bottom Card)
  const pairedTestimonials = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    pairedTestimonials.push(testimonials.slice(i, i + 2));
  }

  // Responsive: Number of columns to show
  const getVisibleColumns = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1280) return 4; // Extra Large screens: 4 columns
      if (window.innerWidth >= 1024) return 3; // Desktop: 3 columns
      if (window.innerWidth >= 768) return 2; // Tablet: 2 columns
      return 1; // Mobile: 1 column
    }
    return 3;
  };

  const [visibleColumns, setVisibleColumns] = useState(3);

  useEffect(() => {
    const handleResize = () => setVisibleColumns(getVisibleColumns());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Animations with useGSAP
  useGSAP(
    () => {
      // Title Animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
        },
      );
      // Columns Stagger Animation
      gsap.fromTo(
        ".testimonial-column",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: { trigger: containerRef.current, start: "top 70%" },
        },
      );
    },
    { scope: containerRef },
  );

  // Slider Logic (keeps using useEffect as it depends on state changes, but we can animate with gsap directly)
  useEffect(() => {
    const columnWidthPercent = 100 / visibleColumns;
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        xPercent: -(currentColumnIndex * columnWidthPercent),
        duration: 0.6,
        ease: "power2.out",
      });
    }
  }, [currentColumnIndex, visibleColumns]);

  const nextSlide = () => {
    if (currentColumnIndex < pairedTestimonials.length - visibleColumns) {
      setCurrentColumnIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentColumnIndex > 0) {
      setCurrentColumnIndex((prev) => prev - 1);
    }
  };

  return (
    <div
      ref={containerRef}
      className="bg-white min-h-screen py-20 px-4 md:px-12 font-sans overflow-hidden"
    >
      {/* SEC Label */}
      <div className="w-full mb-8 relative border-t border-gray-200 pt-2">
        <span className="text-xs text-black tracking-widest uppercase font-semibold">
          SEC.
        </span>
      </div>

      {/* Header & Navigation */}
      <div className="flex flex-wrap justify-between items-center mb-12 gap-4">
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl font-bold text-gray-800 tracking-wide uppercase"
        >
          TESTIMONIALS
        </h2>

        {/* Nav Buttons */}
        <div className="flex gap-4">
          <button
            onClick={prevSlide}
            disabled={currentColumnIndex === 0}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md border border-gray-100 transition-all duration-300 
              ${
                currentColumnIndex === 0
                  ? "bg-gray-50 text-gray-300 cursor-not-allowed"
                  : "bg-white text-gray-800 hover:bg-black hover:text-white"
              }`}
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            disabled={
              currentColumnIndex >= pairedTestimonials.length - visibleColumns
            }
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md border border-gray-100 transition-all duration-300 
              ${
                currentColumnIndex >= pairedTestimonials.length - visibleColumns
                  ? "bg-gray-50 text-gray-300 cursor-not-allowed"
                  : "bg-white text-gray-800 hover:bg-black hover:text-white"
              }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Slider Window */}
      <div className="overflow-hidden px-1 lg:px-50 w-full">
        <div
          ref={sliderRef}
          className="flex w-full"
          style={{
            width: `${(pairedTestimonials.length / visibleColumns) * 100}%`,
          }}
        >
          {pairedTestimonials.map((pair, index) => (
            <div
              key={index}
              // Column container takes up fluid space, but centers the fixed cards inside
              className="testimonial-column flex flex-col  gap-3 items-center justify-start border-none outline-none"
              style={{ width: `${100 / pairedTestimonials.length}%` }}
            >
              {pair.map((item) => (
                <div
                  key={item.id}
                  // STRICT WIDTH of 218px APPLIED HERE
                  className="group bg-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 w-[218px] shrink-0"
                >
                  {/* Image Area: STRICT HEIGHT of 153px */}
                  <div className="relative w-full h-[153px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    {/* Play Button */}
                    <div className="absolute top-3 left-3">
                      <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                        <Play
                          size={10}
                          className="fill-black text-black ml-0.5"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-3 bg-[#f5f5f5] text-center border-t border-gray-200 min-h-[80px] flex flex-col justify-center">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">
                      {item.title}
                    </p>
                    <h3 className="text-gray-800 font-medium text-xs leading-tight">
                      Review by {item.name}
                    </h3>
                  </div>
                </div>
              ))}

              {/* Spacer if a column has only 1 item */}
              {pair.length === 1 && (
                <div className="invisible w-[218px] h-[153px]"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
