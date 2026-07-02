import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const supportTopics = [
  {
    id: 1,
    title: "Product Manuals",
    desc: "Download guides and installation instructions.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        ></path>
      </svg>
    ),
  },
  {
    id: 2,
    title: "Warranty & Repair",
    desc: "Check warranty status or schedule a service.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        ></path>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Shipping & Delivery",
    desc: "Track your order and shipping policies.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
        ></path>
      </svg>
    ),
  },
  {
    id: 4,
    title: "Troubleshooting",
    desc: "Quick fixes for common product issues.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        ></path>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        ></path>
      </svg>
    ),
  },
];

const SupportPage = () => {
  const containerRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Image Entrance Animation (Expands from center)
      gsap.fromTo(
        imageWrapperRef.current,
        { clipPath: "inset(20% 45% 20% 45% round 100px)" }, // Small pill shape
        {
          clipPath: "inset(0% 0% 0% 0% round 300px 300px 0 0)", // Full Arch shape
          duration: 1.5,
          ease: "power4.inOut",
        }
      );

      // 2. List Items Stagger
      gsap.fromTo(
        ".support-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          delay: 0.5,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-white font-sans text-gray-900">
      {/* --- Top Header with Search --- */}
      <div className="pt-32 pb-16 px-6 md:px-20 text-center">
        <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">
          Support Center
        </h4>
        <h1 className="text-5xl md:text-7xl font-black mb-10 tracking-tight">
          HOW CAN WE <br />{" "}
          <span className="text-gray-400 font-serif italic font-light">
            help you today?
          </span>
        </h1>

        {/* Premium Search Bar */}
        {/* <div className="relative max-w-2xl mx-auto group">
          <input
            type="text"
            placeholder="Search for issues, manuals, or topics..."
            className="w-full py-6 px-8 bg-gray-50 rounded-full border border-gray-200 text-lg focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all shadow-sm group-hover:shadow-md"
          />
          <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black text-white w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </button>
        </div> */}
      </div>

      {/* --- Main Split Content --- */}
      <div className="flex flex-col lg:flex-row px-4 sm:px-8 lg:px-20 pb-32 gap-16 lg:gap-24 relative">
        {/* --- Left Side: Sticky Creative Image --- */}
        <div className="w-full lg:w-[40%] hidden lg:block relative">
          {/* Sticky Container */}
          <div className="sticky top-10 h-[600px] w-full">
            <div
              ref={imageWrapperRef}
              className="w-full h-full relative overflow-hidden shadow-2xl bg-gray-100"
            >
              {/* Dark Overlay for text contrast */}
              <div className="absolute inset-0 bg-black/10 z-10 mix-blend-multiply"></div>

              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop"
                alt="Customer Support"
                className="w-full h-full object-cover"
              />

              {/* Content Inside Image */}
              <div className="absolute bottom-10 left-0 w-full text-center z-20 px-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white">
                  <p className="uppercase text-xs font-bold tracking-widest mb-2 opacity-80">
                    Live Chat
                  </p>
                  <h3 className="text-2xl font-bold mb-2">Need human help?</h3>
                  <p className="text-sm opacity-80 mb-4">
                    Our experts are available 24/7 to assist you.
                  </p>
                
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Right Side: Support Topics List --- */}
        <div
          ref={listRef}
          className="w-full lg:w-[60%] flex flex-col justify-center"
        >
          <div className="mb-8 border-b border-gray-200 pb-4">
            <h3 className="text-xl font-bold uppercase tracking-wider">
              Help Categories
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {supportTopics.map((topic) => (
              <div
                key={topic.id}
                className="support-item group relative bg-gray-50 hover:bg-black rounded-xl p-2 lg:p-8 transition-all duration-500 cursor-pointer overflow-hidden border border-gray-100 hover:border-black hover:shadow-2xl"
              >
                <div className="flex items-start gap-6 relative z-10">
                  {/* Icon Box */}
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black group-hover:scale-110 transition-transform duration-500 shadow-sm shrink-0">
                    {topic.icon}
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h4 className="text-xl lg:text-2xl font-bold text-gray-900 group-hover:text-white mb-2 transition-colors duration-300">
                      {topic.title}
                    </h4>
                    <p className="text-gray-500 text-sm lg:text-lg group-hover:text-gray-400 transition-colors duration-300">
                      {topic.desc}
                    </p>
                  </div>

                  {/* Arrow Icon that appears on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transform translate-x-[-20px] group-hover:translate-x-0 transition-all duration-500 flex items-center h-full">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Image Fallback (Simple version for small screens) */}
          <div className="lg:hidden mt-12 rounded-2xl overflow-hidden h-64 relative">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop"
              alt="Support"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <button className="bg-white text-black px-6 py-3 rounded-full font-bold uppercase">
                Contact Support
              </button>
            </div>
          </div>

          {/* Bottom Contact Strip */}
          <div className="mt-16 p-8 bg-gray-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h5 className="font-bold text-lg mb-1">
                Still can't find what you're looking for?
              </h5>
              <p className="text-gray-500 text-sm">
                Send us an email or Call and we'll get back to you.
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
