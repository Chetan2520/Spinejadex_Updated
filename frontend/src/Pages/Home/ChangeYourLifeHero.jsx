import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ChangeYourLifeHero = () => {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const textContainerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);

  // Responsive Image Logic
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Mobile break point
    };

    // Initial check
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Image Animation (Right se Left) - Note: imageRef logic removed as background handles it now or if using img element
      // Since we are using background image, we animate the text only or the container entrance
      // Text Animations (Left se Right, Staggered)
      tl.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
      )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6",
        )
        .fromTo(
          buttonRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.6",
        );
    },
    { scope: sectionRef },
  );

  // Use desktop image for background, mobile image will be rendered as an img tag
  const backgroundImage = "./changelife.jpg";
  const mobileImage = "/changelife-mobile.jpg";

  return (
    <section
      ref={sectionRef}
      style={{
        // Only show background image on desktop
        backgroundImage: isMobile ? "none" : `url(${backgroundImage})`,
        backgroundColor: isMobile ? "#000" : "transparent", // Fallback color for mobile
      }}
      className={`min-h-screen w-full bg-cover bg-center bg-no-repeat text-white flex items-center justify-center overflow-hidden relative ${
        isMobile ? "py-0 items-start" : "py-0"
      }`}
    >
      {/* Overlay (Desktop only) */}
      {!isMobile && <div className="absolute inset-0 bg-black/20 z-0"></div>}

      {/* Main Content Container */}
      <div
        className={`container mx-auto ${
          isMobile ? "px-0" : "px-6 lg:px-16"
        } flex flex-col lg:flex-row items-center relative z-10 w-full h-full`}
      >
        {/* --- MOBILE IMAGE (Visible only on mobile) --- */}
        {isMobile && (
          <div className="w-full">
            <img
              src={mobileImage}
              alt="Change Your Life"
              className="w-full h-auto object-cover max-h-[60vh]"
            />
          </div>
        )}

        {/* --- CONTENT --- */}
        <div
          ref={textContainerRef}
          // Mobile: Width 100%, Padding, Below Image. Desktop: Width 1/2, Left aligned.
          className={`w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left 
            ${isMobile ? "mt-8 px-6 pb-12" : "mt-0 lg:ml-20 xl:ml-32"}`}
        >
          <div ref={titleRef} className="flex flex-col">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-md">
              Shrine of Relaxation
            </h1>
          </div>

          <p
            ref={subtitleRef}
            className="text-gray-100 lg:text-gray-300 text-lg md:text-xl lg:text-xl max-w-md font-light leading-relaxed mb-8 lg:mb-10 tracking-wide drop-shadow-md lg:drop-shadow-none"
          >
            Aesthetic and cosy edge of bliss!
            <br />
            Shrine of your body relaxation.
          </p>

          <button
            ref={buttonRef}
            onClick={() => navigate("/products/vs-989")}
            className="px-10 py-3 lg:px-14 lg:py-5 border border-white lg:border-gray-400 text-white lg:text-gray-200 text-xs lg:text-sm font-medium uppercase tracking-[0.2em] hover:border-white hover:text-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
          >
            Know More
          </button>
        </div>
      </div>
    </section>
  );
};

export default ChangeYourLifeHero;
