import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SupremeHybridHero = () => {
  const navigate = useNavigate();
  // Refs for GSAP targeting
  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);
  const contentContainerRef = useRef(null);
  const headlineRef = useRef(null); // Logo ke liye ref
  const subTextRef = useRef(null);
  const buttonRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1 },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%", // Animation starts when top of section hits 75% of viewport
          toggleActions: "play none none reverse", // Plays on enter, reverses on leave (optional, or 'play none none none')
        },
      });

      tl.fromTo(
        imageContainerRef.current,
        { opacity: 0, x: -50, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 1.2 },
      )
        // FIX: Changed from headlineRef.current.children to headlineRef.current
        // Kyunki ab hum text lines nahi, balki pura logo animate kar rahe hain
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.8",
        )
        .fromTo(
          subTextRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6",
        )
        .fromTo(
          buttonRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.6",
        );
    },
    { scope: sectionRef },
  );

  const chairImageUrl = "/supreme.png";

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#f7f9fb] flex items-center justify-center overflow-hidden py-12 lg:py-0"
    >
      <div className="container mx-auto px-6 lg:px-16 flex gap-0 lg:gap-10 flex-col lg:flex-row items-center">
        {/* Left Column: Image Area */}
        <div
          ref={imageContainerRef}
          className="w-full lg:w-3/5 flex justify-center  lg:justify-end mb-12 lg:mb-0 lg:pr-12 relative z-10"
        >
          <img
            src={chairImageUrl}
            alt="Supreme Hybrid Massage Lounger"
            className="w-full h-auto max-h-[50vh] lg:max-h-[90vh] object-contain"
          />
        </div>

        {/* Right Column: Text Content Area */}
        <div
          ref={contentContainerRef}
          className="w-full lg:w-2/5 flex  flex-col items-center lg:items-start text-center lg:text-left z-20"
        >
          {/* FIX: Ref wapas lagaya yaha taaki GSAP isse pakad sake */}
          <h1
            ref={headlineRef}
            className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight"
          >
            Supreme Hybrid
          </h1>

          {/* Subtext Restored */}
          <p
            ref={subTextRef}
            className=" text-gray-500 text-base md:text-xl max-w-md leading-relaxed font-light"
          >
            Innovative Massage Techniques,
            <br className="hidden md:block" />
            The Ultimate Massage Experience for an Active Life.
          </p>

          {/* Button */}
          <button
            ref={buttonRef}
            onClick={() => navigate("/products/vs-987")}
            className="mt-12 px-10 py-4 border border-gray-900 text-gray-800 text-sm font-semibold uppercase tracking-[0.15em] hover:bg-gray-900 hover:text-white transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Know More
          </button>
        </div>
      </div>
    </section>
  );
};

export default SupremeHybridHero;
