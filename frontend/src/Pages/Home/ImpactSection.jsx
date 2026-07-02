import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const ImpactMarqueeModern = () => {
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);
  const counterRef = useRef(null);

  // Logos List (High Quality)
  const logosBase = [
    { name: "UPI", src: "https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" },
    { name: "RuPay", src: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Rupay-Logo.png" },
    { name: "NPCI", src: "https://up.yimg.com/ib/th/id/OIP.Saaz_cTfeSrBEMTtmtIgOQHaCf?pid=Api&rs=1&c=1&qlt=95&w=353&h=118" },
    { name: "BHIM", src: "https://up.yimg.com/ib/th/id/OIP.jHcBrwClOVO8nEiSWhTMhQHaB3?pid=Api&rs=1&c=1&qlt=95&w=346&h=86" },
    { name: "Visa", src: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" },
    { name: "Mastercard", src: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" },
    { name: "Google Pay", src: "https://tse2.mm.bing.net/th/id/OIP.arezqGrVeKUAmuKTaXGGEgHaEK?pid=Api&P=0&h=220" },
  ];

  // Triple the array for smoother loop on wide screens
  const allLogos = [...logosBase, ...logosBase, ...logosBase];

  useGSAP(() => {
    // 1. Marquee Animation (Infinite Scroll)
    gsap.to(marqueeRef.current, {
      xPercent: -33.33, // Move 1/3rd because we tripled the list
      repeat: -1,
      duration: 20, // Adjust speed here (20s is smooth)
      ease: "none",
    });

    // 2. Counter Animation (0 to 1B+)
    const counterObj = { val: 0 };
    gsap.to(counterObj, {
        val: 1,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
            if(counterRef.current) {
                counterRef.current.innerText = counterObj.val.toFixed(1) + " Billion+"; 
            }
        },
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
        }
    });

    // 3. Fade In Elements
    gsap.fromTo(".fade-up", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: "top 75%" } }
    );

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="w-full py-24 bg-white flex flex-col items-center overflow-hidden font-sans border-t border-gray-100"
    >
      
      {/* --- CONTENT BLOCK --- */}
      {/* Max-width lagaya taaki text bohot bada na ho jaye */}
      <div className="text-center px-6 max-w-4xl mx-auto mb-16">
        
        <div className="fade-up inline-block px-3 py-1 mb-6 border border-gray-200 rounded-full bg-gray-50">
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Global Trust
            </span>
        </div>

        <h2 className="fade-up text-3xl md:text-5xl font-serif text-gray-900 mb-2 leading-tight">
          Empowering
        </h2>
        
        {/* The Big Number (Animated) */}
        <h1 ref={counterRef} className="fade-up text-5xl md:text-7xl font-bold tracking-tight text-[#C8AA6E] mb-6">
          0 Billion+
        </h1>

        <p className="fade-up text-sm md:text-base text-gray-500 font-light max-w-xl mx-auto leading-relaxed">
            We are the backbone for the world's most trusted financial institutions. Moving money seamlessly, securely, and instantly.
        </p>
      </div>


      {/* --- THE MARQUEE STRIP --- */}
      {/* Isko ek bounded box mein rakha hai */}
      <div className="fade-up w-full max-w-[1400px] border-y border-gray-100 bg-[#FAFAFA] relative py-8">
        
        {/* Gradient Fade Edges (Left & Right) */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Moving Container */}
        <div className="overflow-hidden flex">
            <div ref={marqueeRef} className="flex items-center gap-12 md:gap-20 px-10 w-max">
                {allLogos.map((logo, index) => (
                    <div 
                        key={index} 
                        className="group flex-shrink-0 flex items-center justify-center h-12 w-28 md:w-32 opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                    >
                        <img 
                            src={logo.src} 
                            alt={logo.name} 
                            // Size control: 'h-8' ensures logos aren't huge
                            className="h-6 md:h-8 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                        />
                    </div>
                ))}
            </div>
        </div>

      </div>

    </section>
  );
};

export default ImpactMarqueeModern;