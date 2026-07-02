import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger to handle scroll-based animations
gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: "01",
    text: "A premium product crafted with highest stature and quality",
  },
  {
    id: "02",
    text: "You receive the highest warranty in the industry with an impeccable proficiency",
  },
  {
    id: "03",
    text: "Be in nirvana with the world-class massage chairs that avail you with superior services",
  },
  {
    id: "04",
    text: "We offer the best and efficient after-sale services so that your massage chair is always tending to the ailments",
  },
];

const WhySpineJadex = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);

  useGSAP(
    () => {
      // 1. Heading Animation (Fade in from left)
      gsap.fromTo(
        headingRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%", // Animation starts when top of section hits 80% of viewport
          },
        },
      );

      // 2. Grid Items Animation (Staggered Fade Up)
      // Note: We target children divs of the grid
      gsap.fromTo(
        gridRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2, // Items will appear one by one with 0.2s delay
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="bg-black text-white py-20 lg:py-32 px-6 overflow-hidden"
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row">
          {/* --- LEFT SIDE: Heading --- */}
          <div
            ref={headingRef}
            className="w-full lg:w-1/3 mb-16 lg:mb-0 relative"
          >
            {/* Small Label */}
            <span className="text-xs font-semibold tracking-widest text-gray-500 mb-4 block uppercase">
              SEC.
            </span>

            {/* Big Heading */}
            <h2 className="text-3xl md:text-4xl font-bold tracking-wide text-[#333333] uppercase">
              Why Spine Jadex
            </h2>
          </div>

          {/* --- RIGHT SIDE: Grid Content --- */}
          <div
            ref={gridRef}
            className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-y-16 lg:gap-y-24 px-0 lg:px-28 "
          >
            {features.map((item) => (
              <div key={item.id} className="flex flex-col items-start">
                {/* Number */}
                <span className="text-5xl md:text-6xl font-bold text-white ">
                  {item.id}
                </span>

                {/* Description Text */}
                <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-xs">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySpineJadex;
