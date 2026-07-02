import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Star, Shield, Truck, CreditCard } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// --- SECTION 1: ABOUT STORY (Same Premium Logic) ---
const AboutStoryCreative = () => {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const imageOverlayRef = useRef(null);

  const images = ["/hero.jpg", "/changelife-mobile.jpg", "/Products/VS901/whitegold.jpg"];
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".story-text-block");
      const imageContainer = imageOverlayRef.current;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: rightColRef.current,
        scrub: true,
      });

      sections.forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => {
            gsap.to(imageContainer, {
              opacity: 0,
              scale: 1.1,
              duration: 0.3,
              onComplete: () => {
                imageContainer.style.backgroundImage = `url(${images[index]})`;
                gsap.to(imageContainer, {
                  opacity: 1,
                  scale: 1,
                  duration: 0.8,
                  ease: "power2.out",
                });
              },
            });
            gsap.to(section, { opacity: 1, x: 0, duration: 0.5 });
            gsap.to(section.querySelector(".bullet-point"), {
              backgroundColor: "#C8AA6E",
              scale: 1.5,
              duration: 0.3,
            });
          },
          onLeaveBack: () => {
            if (index > 0) {
              gsap.to(imageContainer, {
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                  imageContainer.style.backgroundImage = `url(${
                    images[index - 1]
                  })`;
                  gsap.to(imageContainer, { opacity: 1, duration: 0.5 });
                },
              });
            }
            gsap.to(section, { opacity: 0.3, x: -20, duration: 0.5 });
            gsap.to(section.querySelector(".bullet-point"), {
              backgroundColor: "#E5E7EB",
              scale: 1,
              duration: 0.3,
            });
          },
          onEnterBack: () => {
            gsap.to(section, { opacity: 1, x: 0, duration: 0.5 });
            gsap.to(section.querySelector(".bullet-point"), {
              backgroundColor: "#C8AA6E",
              scale: 1.5,
              duration: 0.3,
            });
          },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-white text-gray-900 font-sans flex flex-col lg:flex-row"
    >
      <div
        ref={leftColRef}
        className="w-full lg:w-1/2 py-24 px-6 sm:px-12 lg:px-24 z-10 relative"
      >
        <div className="absolute left-8 sm:left-14 top-0 bottom-0 w-[1px] bg-gray-100 hidden sm:block"></div>
        <div className="h-[15vh] hidden lg:block"></div>

        {/* Text Blocks */}
        {[
          {
            id: "01",
            title: "Origins of Excellence",
            text: "Spine Jadex Healthcare Equipment is a 20-year odyssey. An ISO 9001:2015 certified establishment merging technology with wellbeing.",
          },
          {
            id: "02",
            title: "Designed for Luxury",
            text: "Based in India, dominating the premium massage chair market. Our designs are therapeutic sculptures curated for your lifestyle.",
          },
          {
            id: "03",
            title: "The Standard of Trust",
            text: "Performance. Durability. Elegance. Every model is meticulously reviewed to meet the Spine Jadex Standard.",
          },
        ].map((block, idx) => (
          <div
            key={idx}
            className="story-text-block min-h-[70vh] flex flex-col justify-center opacity-30 transform -translate-x-5 transition-all pl-8 sm:pl-16 relative"
          >
            <div className="bullet-point absolute left-0 sm:left-[-5px] top-12 w-3 h-3 rounded-full bg-gray-200 hidden sm:block transition-all"></div>
            <span className="text-6xl font-serif text-[#C8AA6E] opacity-20 absolute -top-10 left-10">
              {block.id}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-gray-900">
              {block.title}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-md font-light">
              {block.text}
            </p>
          </div>
        ))}
      </div>

      <div
        ref={rightColRef}
        className="hidden lg:flex w-1/2 h-screen sticky top-0 bg-white items-center justify-center p-12 lg:p-20"
      >
        <div className="relative w-full h-[80%] overflow-hidden rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.1)]">
          <div
            ref={imageOverlayRef}
            className="w-full h-full bg-cover bg-center transition-transform duration-1000"
            style={{ backgroundImage: `url(${images[0]})` }}
          >
            <div className="absolute inset-0 bg-black/5"></div>
          </div>
          <div className="absolute inset-4 border border-white/30 rounded-[1.5rem] pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

// --- SECTION 2: COMMITMENT (Updated Size & Layout) ---
const CommitmentShutters = () => {
  const [activeId, setActiveId] = useState(null);

  const commitments = [
    {
      id: "01",
      title: "Service",
      icon: <Star />,
      text: "Customer-centric professionals ensuring you get the right guidance.",
      img: "https://images.unsplash.com/photo-1496115965489-21be7e6e59a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHN1cHBvcnR8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: "02",
      title: "Pricing",
      icon: <CreditCard />,
      text: "Honest, transparent pricing. Absolutely zero hidden charges.",
      img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "03",
      title: "Shipping",
      icon: <Truck />,
      text: "Free shipping and professional installation provided by our team.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: "04",
      title: "Rewards",
      icon: <Shield />,
      text: "Flexible payment options and an exclusive rewards program.",
      img: "https://plus.unsplash.com/premium_photo-1713797852501-96318a59793e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmV3YXJkc3xlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  return (
    <div className="w-full bg-[#FAFAFA] py-20 px-6 sm:px-12 lg:px-20 border-t border-gray-100">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-[#C8AA6E] mb-3">
          Our Vow
        </h4>
        <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-900 mb-4">
          The Spine Jadex Commitment
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          Hover to explore the pillars that define our premium service.
        </p>
      </div>

      {/* --- CREATIVE CARDS (Height fixed to 450px) --- */}
      <div
        className="flex flex-col lg:flex-row h-[800px] lg:h-[450px] w-full gap-4 max-w-7xl mx-auto"
        onMouseLeave={() => setActiveId(null)}
      >
        {commitments.map((item) => {
          const isActive = activeId === item.id;
          const isIdle = activeId === null;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveId(item.id)}
              className={`relative rounded-3xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group cursor-pointer border border-white shadow-lg hover:shadow-2xl
                        ${isActive ? "lg:flex-[3]" : "lg:flex-1"}`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 overflow-hidden bg-gray-100">
                <img
                  src={item.img}
                  alt={item.title}
                  className={`w-full h-full object-cover transition-all duration-1000 transform
                                ${
                                  isActive
                                    ? "scale-100 opacity-100 grayscale-0"
                                    : isIdle
                                      ? "scale-105 opacity-90 grayscale"
                                      : "scale-105 opacity-30 grayscale"
                                }`}
                />
                {/* Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 transition-opacity duration-500 ${
                    isActive ? "opacity-90" : "opacity-60"
                  }`}
                ></div>
              </div>

              {/* Gold Top Border */}
              <div
                className={`absolute top-0 left-0 h-1 bg-[#C8AA6E] transition-all duration-500 ${
                  isActive ? "w-full" : "w-0"
                }`}
              ></div>

              {/* Card Content (Padding Reduced) */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                {/* Top: Icon & ID */}
                <div className="flex justify-between items-start">
                  <span
                    className={`text-2xl font-serif font-bold transition-all duration-500 text-white/80`}
                  >
                    {item.id}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 backdrop-blur-md
                                    ${
                                      isActive
                                        ? "bg-[#C8AA6E] border-[#C8AA6E] text-white"
                                        : "bg-white/10 border-white/20 text-white"
                                    }`}
                  >
                    {React.cloneElement(item.icon, { size: 18 })}
                  </div>
                </div>

                {/* Bottom: Title & Description */}
                <div className="relative">
                  {/* Title */}
                  <h3
                    className={`text-xl font-bold uppercase tracking-wider mb-2 transition-all duration-500 text-white
                                    ${
                                      isActive
                                        ? "translate-y-0 opacity-100"
                                        : "lg:rotate-[-90deg] lg:origin-bottom-left lg:absolute lg:bottom-0 lg:left-0 lg:w-[300px] lg:translate-y-0 translate-y-0"
                                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <div
                    className={`overflow-hidden transition-all duration-700 ease-in-out ${
                      isActive
                        ? "max-h-40 opacity-100 mt-3"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-gray-200 font-light leading-relaxed text-xs border-l-2 border-[#C8AA6E] pl-3">
                      {item.text}
                    </p>
                    <button className="mt-4 text-[10px] font-bold uppercase tracking-widest text-[#C8AA6E] flex items-center gap-2">
                      Discover <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const AboutPageFixed = () => {
  return (
    <div className="w-full bg-white overflow-x-hidden">
      <AboutStoryCreative />
      <CommitmentShutters />
    </div>
  );
};

export default AboutPageFixed;
