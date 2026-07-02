import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// --- MAIN HERO COMPONENT ---
const Hero = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(
    () => {
      // Zoom-out and fade-in effect on load
      gsap.fromTo(
        imageRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
      );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#0e0d15] px-0 lg:px-10"
    >
      {/* <NavbarBottom/> */}
      <Link to="/products/vs-989" className="block w-full">
        <div
          ref={imageRef}
          style={{
            backgroundImage: 'url("/hero.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="relative w-full h-[60vh] lg:h-[calc(100vh-32px)] flex items-center justify-center overflow-hidden"
        ></div>
      </Link>
    </div>
  );
};

export default Hero;
