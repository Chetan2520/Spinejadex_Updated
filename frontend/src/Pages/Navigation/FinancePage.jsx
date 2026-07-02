import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CreditCard,
  CheckCircle,
  FileText,
  Smartphone,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PremiumFinancePage = () => {
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Hero Text Stagger
      gsap.fromTo(
        ".hero-line",
        { y: 100, opacity: 0, rotateX: -20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
        },
      );

      // 2. Image Reveal (Curtain Effect)
      gsap.to(".hero-img-mask", {
        height: "0%",
        duration: 1.5,
        ease: "power2.inOut",
        delay: 0.2,
      });

      // 3. Infinite Marquee Animation
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 20,
        ease: "linear",
      });

      // 4. Feature Cards Hover-up
      gsap.fromTo(
        ".feature-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".features-section", start: "top 75%" },
        },
      );

      // 5. Contact Grid Lines Draw
      gsap.fromTo(
        ".grid-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "expo.out",
          scrollTrigger: { trigger: ".contact-section", start: "top 80%" },
        },
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full bg-white text-gray-900 font-sans overflow-x-hidden selection:bg-black selection:text-white"
    >
      {/* --- Section 1: Editorial Hero --- */}
      <div className="relative pt-32 pb-20 px-6 sm:px-12 lg:px-24 min-h-screen flex flex-col justify-between">
        {/* Top Branding */}
        <div className="flex justify-between items-end border-b border-gray-200 pb-6 mb-12">
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
            Finance Solutions
          </h4>
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-900">
              Toll Free
            </p>
            <p className="font-serif italic text-gray-500">9818555792</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
          {/* Left: Huge Typography */}
          <div className="w-full lg:w-1/2 z-10">
            <div className="overflow-hidden">
              <h1 className="hero-line text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-[0.85] tracking-tight mb-4">
                Own the
              </h1>
            </div>
            <div className="overflow-hidden mb-8">
              <h1 className="hero-line text-6xl md:text-8xl lg:text-9xl font-serif font-medium leading-[0.85] tracking-tight text-gray-400 italic">
                Lifestyle.
              </h1>
            </div>

            <p className="hero-line text-gray-600 text-lg md:text-xl leading-relaxed max-w-md mb-12 font-light">
              Spine Jadexprovides instant Easy Finance payment options. Relax
              now and pay later with zero paperwork and absolute transparency.
            </p>

            <div className="hero-line flex items-center gap-8">
              <button className="group bg-black text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center gap-3">
                Check Eligibility
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <span className="text-sm font-bold uppercase underline decoration-gray-300 underline-offset-4 cursor-pointer hover:text-gray-500">
                How it works
              </span>
            </div>
          </div>

          {/* Right: Creative Image Reveal */}
          <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[600px]">
            <div className="absolute inset-0 w-full h-full overflow-hidden rounded-t-[200px] shadow-2xl">
              {/* The Mask Overlay */}
              <div className="hero-img-mask absolute top-0 left-0 w-full h-full bg-white z-20"></div>

              <img
                src="./hero.jpg"
                alt="Luxury Relaxation"
                className="w-full h-full object-cover  transition-all duration-1000 transform scale-105 hover:scale-100"
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- Section 2: Infinite Marquee (Ticker) --- */}
      <div className="w-full bg-black text-white py-6 overflow-hidden border-y border-gray-800">
        <div
          ref={marqueeRef}
          className="whitespace-nowrap flex items-center gap-16 text-2xl font-light uppercase tracking-widest"
        >
          <span>• Easy Finance Options</span>
          <span>• Zero Processing Fee</span>
          <span>• 100% Digital Process</span>
          <span>• Instant Approval</span>
          <span className="text-gray-500 italic font-serif">
            Relax Now Pay Later
          </span>
          <span>• Easy Finance Options</span>
          <span>• Zero Processing Fee</span>
          <span>• 100% Digital Process</span>
          <span>• Instant Approval</span>
          <span className="text-gray-500 italic font-serif">
            Relax Now Pay Later
          </span>
        </div>
      </div>

      {/* --- Section 3: Smart Way to Buy (Clean Layout) --- */}
      <div className="features-section py-32 px-6 sm:px-12 lg:px-24 bg-gray-50">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">
              The Process
            </h4>
            <h2 className="text-4xl md:text-6xl font-serif font-medium">
              A Smarter Way <br /> To Buy.
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs mt-6 md:mt-0">
            Choose a loan that fits your requirements. No hidden fees, just pure
            comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <FileText strokeWidth={1} />,
              title: "No Fees",
              desc: "No processing fees or hidden charges.",
            },
            {
              icon: <CreditCard strokeWidth={1} />,
              title: "Flexible Plans",
              desc: "Easy financing on select premium models.",
            },
            {
              icon: <CheckCircle strokeWidth={1} />,
              title: "Paperless",
              desc: "100% online submission process.",
            },
            {
              icon: <Smartphone strokeWidth={1} />,
              title: "Instant",
              desc: "Get approved in minutes online.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="feature-item group bg-white p-10 border border-gray-300 hover:border-black transition-colors duration-500 relative cursor-default"
            >
              <div className="mb-8 w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-black group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Bottom Line Animation */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-black group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Section 4: Contact (Swiss Grid Style) --- */}
      <div className="contact-section py-24 px-6 sm:px-12 lg:px-24 bg-white">
        <div className="border-t border-black mb-16 pt-8">
          <h2 className="text-8xl md:text-[10rem] font-black tracking-tighter text-gray-100 leading-none select-none">
            CONTACT
          </h2>
          <div className="relative -mt-8 md:-mt-16 ml-2 md:ml-4">
            <h3 className="text-4xl font-serif italic">Get in touch</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0">
          {/* Column 1 */}
          <div className="lg:border-r border-gray-200 lg:pr-12 relative">
            <div className="grid-line absolute top-0 left-0 w-full h-[1px] bg-gray-200 origin-left lg:hidden"></div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 pt-8 lg:pt-0">
              Toll Free & Phone
            </h4>

            <div className="space-y-8">
              <div>
                <p className="text-3xl font-medium mb-1">9818555792</p>
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-[10px] font-bold uppercase tracking-wider rounded-full">
                  Toll Free
                </span>
              </div>
              <div className="space-y-2 text-gray-600">
                <p>9354150547</p>
                <p>9999932705</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                  Mobile
                </p>
                <p className="text-xl">9999932705</p>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:border-r border-gray-200 lg:px-12 relative">
            <div className="grid-line absolute top-0 left-0 w-full h-[1px] bg-gray-200 origin-left"></div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-8 pt-8">
              Headquarters
            </h4>

            <address className="not-italic text-lg text-gray-800 leading-relaxed space-y-1">
              <p className="font-bold">Spine Jadex Health Care Co.</p>
              <p>126A Baldev Park, Parwana Road,</p>
              <p>Delhi 110051</p>
            </address>

            <div className="mt-12">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                Email Us
              </h4>
              <a
                href="mailto:spinejadex@gmail.com"
                className="text-xl underline decoration-gray-300 underline-offset-4 hover:text-gray-500"
              >
                spinejadex@gmail.com
              </a>
            </div>
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default PremiumFinancePage;
