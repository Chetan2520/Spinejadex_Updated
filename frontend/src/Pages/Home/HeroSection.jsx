import React from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[60vh] lg:h-[80vh] bg-black text-white flex items-center justify-center overflow-hidden">
      {/* Background Image/Video Placeholder */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: 'url("/hero-bg.jpg")',
          backgroundPosition: "center",
        }}
      >
        {/* If you have a video, you can use a video tag here instead */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
          Experience Ultimate Relaxation
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Discover our premium range of massage chairs designed to rejuvenate
          your body and mind.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/products/vs-901")}
            className="px-8 py-3 bg-white text-black font-bold uppercase tracking-wider rounded-sm hover:bg-gray-200 transition-colors"
          >
            Shop Now
          </button>
          <button
            onClick={() => navigate("/about")}
            className="px-8 py-3 border border-white text-white font-bold uppercase tracking-wider rounded-sm hover:bg-white/10 transition-colors"
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
