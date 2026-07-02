import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function PremiumBanner() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", // Animates when top of section hits 80% of viewport
          toggleActions: "play none none reverse", // Replays if scrolled back up
        },
      });

      tl.fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      )
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.6",
        )
        .fromTo(
          buttonRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.6",
        );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-black text-white overflow-hidden py-16 md:py-24"
    >
      {/* --- Background Layer --- */}
      <div
        className="absolute inset-0 z-0"
        style={{

          backgroundImage: "url('/texture1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* --- NEW: Black Overlay Layer --- */}

      <div className="absolute inset-0 z-1 bg-black opacity-70"></div>

      {/* --- Content Container --- */}
    
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left Side: Text */}
          <div className="max-w-2xl">
            <h1
              ref={textRef}
              className="mt-4 text-lg md:text-3xl font-bold text-white leading-tight tracking-wide opacity-0" // Initial opacity 0 to prevent flash
            >
             
              Discover the Ultimate
              <br className="hidden md:block" />
              Luxury Relaxation Experience.
            </h1>

            <p
              ref={subtitleRef}
              className="mt-4 text-lg md:text-lg text-gray-300 font-thin tracking-wide opacity-0" // Initial opacity 0
            >
              Premium Japanese craftsmanship designed for your absolute
              well-being.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
