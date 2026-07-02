import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ShieldCheck,
  Zap,
  PenTool,
  Phone,
  Mail,
  CheckCircle,
  ArrowDown,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const WarrantyPremiumStack = () => {
  const containerRef = useRef(null);

  const warrantyData = [
    {
      id: "01",
      title: "Spine Jadex Assurance",
      subtitle: "The Promise",
      icon: <ShieldCheck />,
      text: "Spine Jadex is proud to deliver outstanding services all the time with the right warranty. We offer end-to-end dependability and responsiveness. We are committed to offering an easy and smooth purchase. Minimum warranty is one year, varying up to 9 years based on the model.",
      img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop",
    },
    {
      id: "02",
      title: "Coverage Scope",
      subtitle: "What's Included",
      icon: <CheckCircle />,
      text: "Spine Jadex is responsible for any repair or replacements of any defective equipment during the service period at our sole discretion. Spine Jadex will bring the chairs from faulty to properly functioning. The warranty provided covers the original terms and cannot be transferred.",
      img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "03",
      title: "Exclusions",
      subtitle: "Limitations",
      icon: <Zap />,
      text: "Warranty does not cover damages caused by sudden voltage fluctuations, physical damages, usage not listed in the instruction manual, or unauthorized repairs. Any of these actions will make the warranty null and void immediately.",
      img: "https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TWFpbnRlbmFuY2V8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: "04",
      title: "AMC",
      subtitle: "Annual Maintenance",
      icon: <PenTool />,
      text: "Spine Jadex offers an Annual Maintenance Contract (AMC). Our team of professionals will help you in taking care of the massage chairs, and we maintain them regularly on a periodic basis. Our professional team is experienced and trained to handle any repairs.",
      img: "https://plus.unsplash.com/premium_photo-1721830791498-ec809d9d94ec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWFpbnRlbmFuY2V8ZW58MHx8MHx8fDA%3D",
    },
  ];

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#F0F0F0] text-gray-900 font-sans"
    >
      {/* --- SECTION 1: HERO & CONCIERGE CARD --- */}
      <div className="min-h-[90vh] flex flex-col justify-center px-6 sm:px-12 lg:px-24 bg-white relative overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
          <h1 className="text-[20vw] font-black uppercase leading-none">
            Warranty
          </h1>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Intro Text */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-[#C8AA6E]"></span>
              <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-[#C8AA6E]">
                Protection Plan
              </h4>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] text-gray-900 mb-8">
              Warranty & <br />{" "}
              <span className="italic text-gray-400 font-light">
                Assurance.
              </span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md font-light">
              We stand by the quality of our craftsmanship. Scroll down to view
              your coverage details and maintenance options.
            </p>
            <div className="mt-12 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 animate-bounce">
              <ArrowDown size={14} /> Scroll to Explore
            </div>
          </div>

          {/* Right: Premium Contact Card */}
          <div className="bg-[#1a1a1a] text-white p-10 md:p-14 rounded-[2rem] shadow-2xl relative overflow-hidden group">
            {/* Gold Abstract Shape */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#C8AA6E] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>

            <h3 className="text-2xl font-serif mb-8 border-b border-white/10 pb-6">
              Concierge Support
            </h3>

            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-6">
                <div className="p-3 rounded-full border border-white/20 text-[#C8AA6E]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    Toll-Free
                  </p>
                  <p className="text-3xl font-light tracking-wide">
                    9818555792
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                    Support Lines
                  </p>
                  <div className="text-sm text-gray-300 space-y-1 font-light">
                    <p>9354150547</p>
                    <p>9999932705</p>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                    Direct Contact
                  </p>
                  <p className="text-sm text-white font-bold mb-1">
                    9354150547
                  </p>
                  <a
                    href="mailto:spinejadex@gmail.com"
                    className="text-sm text-[#C8AA6E] hover:text-white transition-colors"
                  >
                    spinejadex@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- SECTION 2: THE STACKED DECK (Sticky Cards) --- */}
      <div className="px-4 sm:px-8 lg:px-20 pb-32 pt-10">
        {warrantyData.map((item, index) => {
          // Calculating sticky top position for stacking effect
          const topOffset = 100 + index * 40;

          return (
            <div
              key={item.id}
              className="sticky mb-12 w-full max-w-7xl mx-auto rounded-[3rem] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border border-white"
              style={{ top: `${topOffset}px`, height: "80vh" }} // Height ensures they take up space
            >
              <div className="flex flex-col lg:flex-row h-full bg-white">
                {/* Left: Content */}
                <div className="w-full lg:w-1/2 p-10 md:p-20 flex flex-col justify-center relative bg-white">
                  {/* Watermark ID */}
                  <span className="absolute top-10 left-10 text-9xl font-serif font-bold text-gray-50 -z-0 select-none">
                    {item.id}
                  </span>

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-100 mb-6">
                      <span className="text-[#C8AA6E]">{item.icon}</span>
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                        {item.subtitle}
                      </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-8 leading-tight">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 text-lg leading-relaxed font-light">
                      {item.text}
                    </p>
                  </div>
                </div>

                {/* Right: Image */}
                <div className="w-full lg:w-1/2 h-full relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 transform hover:scale-105"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WarrantyPremiumStack;
