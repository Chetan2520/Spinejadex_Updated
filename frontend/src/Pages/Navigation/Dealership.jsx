import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Briefcase,
  Wrench,
  Settings,
  Megaphone,
  Users,
  CreditCard,
  HeartHandshake,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DealershipCreative = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);

  // State to track hovered item in the support section
  const [activeSupport, setActiveSupport] = useState(null);

  const supportList = [
    {
      id: 1,
      title: "Products & Materials",
      icon: <Briefcase />,
      desc: "Access to legendary quality inventory and premium materials admired globally.",
    },
    {
      id: 2,
      title: "Product Maintenance",
      icon: <Wrench />,
      desc: "Comprehensive maintenance protocols ensuring long-term reliability.",
    },
    {
      id: 3,
      title: "Operation Guidance",
      icon: <Settings />,
      desc: "SOPs and fully supported business management systems.",
    },
    {
      id: 4,
      title: "Marketing Support",
      icon: <Megaphone />,
      desc: "Strategic brand assets to connect directly with your customers.",
    },
    {
      id: 5,
      title: "Professional Training",
      icon: <Users />,
      desc: "In-depth programs to develop your team's expertise.",
    },
    {
      id: 6,
      title: "Smart Card System",
      icon: <CreditCard />,
      desc: "Advance tracking for sales activity and business analytics.",
    },
    {
      id: 7,
      title: "Hand-holding",
      icon: <HeartHandshake />,
      desc: "End-to-end mentorship. We are always just a call away.",
    },
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Animation
      const tl = gsap.timeline();
      tl.from(heroRef.current.querySelector("h1"), {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      })
        .from(
          heroRef.current.querySelector("p"),
          { y: 50, opacity: 0, duration: 0.8 },
          "-=0.5"
        )
        .from(
          ".hero-image-container",
          { scale: 0.9, opacity: 0, duration: 1.2, ease: "expo.out" },
          "-=0.8"
        );

      // Support Items Stagger Reveal
      gsap.utils.toArray(".support-item-wrapper").forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          x: 50,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full bg-white text-gray-900 font-sans selection:bg-[#111111]/30"
    >
      {/* --- SECTION 1: HERO (Asymmetrical Overlap) --- */}
      <div
        ref={heroRef}
        className="relative min-h-[90vh] flex items-center pt-24 pb-20 px-6 sm:px-12 lg:px-24 overflow-hidden"
      >
        {/* Background Decorative Text */}
        <div className="absolute top-0 left-0 opacity-[0.03] pointer-events-none select-none">
          <h1 className="text-[25vw] font-black uppercase leading-none tracking-tighter">
            Partner
          </h1>
        </div>

        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-0 relative z-10">
          {/* Left Text content */}
          <div className="w-full lg:w-3/5 lg:pr-12">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-[#111111]"></span>
              <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-[#111111]">
                Dealership Opportunity
              </h4>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] mb-8">
              Start Your <br />{" "}
              <span className="italic font-light text-gray-400">Journey.</span>
            </h1>
            <p className="text-lg leading-relaxed text-gray-500 max-w-xl pl-2 border-l-4 border-gray-100">
              Become a part of Spine Jadex Dealership. Add your business name
              among leading brands, admired for legendary quality. We provide a
              fully supported business management system to develop your
              business and keep you connected.
            </p>
          </div>

          {/* Right Image (Overlapping) */}
          <div className="hero-image-container w-full lg:w-3/5 h-[50vh] lg:h-[70vh] relative lg:-ml-[10%] rounded-[3rem] overflow-hidden shadow-2xl shadow-gray-200/50">
            <img
              src="https://images.unsplash.com/photo-1682686581264-c47e25e61d95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRlc3RpbmF0aW9ufGVufDB8fDB8fHww"
              alt="Business Handshake"
              className="w-full h-full object-cover transition-all duration-1000 transform scale-105 hover:scale-100"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/40 to-transparent mix-blend-overlay"></div>
          </div>
        </div>
      </div>

      {/* --- SECTION 2: THE BLUEPRINT (Interactive Support System) --- */}
      <div className="py-32 px-6 sm:px-12 lg:px-24 bg-[#FAFAFA] relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 relative z-10">
          {/* LEFT SIDE: Sticky Core Message */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32 self-start">
            <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-[#111111] mb-6">
              The Ecosystem
            </h4>
            <h2 className="text-4xl md:text-5xl font-serif font-medium mb-8 leading-tight">
              Overall Support <br /> & Solutions.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-12">
              We don't just provide products; we provide a blueprint to help
              build your own business. Our system is designed to keep you
              connected and supported.
            </p>

            {/* Visual Connection Point (Where lines start) */}
            <div className="hidden lg:flex items-center gap-4 text-[#111111]">
              <CheckCircle2 size={32} />
              <span className="text-sm font-bold uppercase tracking-widest">
                Integrated System
              </span>
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Modules */}
          <div
            className="w-full lg:w-2/3 flex flex-col gap-4"
            onMouseLeave={() => setActiveSupport(null)}
          >
            {supportList.map((item) => {
              const isActive = activeSupport === item.id;
              return (
                <div
                  key={item.id}
                  className="support-item-wrapper relative"
                  onMouseEnter={() => setActiveSupport(item.id)}
                >
                  {/* The Module Card */}
                  <div
                    className={`group relative bg-white p-8 rounded-[2rem] border transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-default overflow-hidden
                                ${
                                  isActive
                                    ? "border-[#111111] shadow-xl shadow-[#111111]/10 translate-x-4"
                                    : "border-gray-100 hover:border-gray-200"
                                }`}
                  >
                    {/* Gold connecting line visual (Desktop only) */}
                    <div
                      className={`hidden lg:block absolute top-1/2 -left-[100px] h-[2px] bg-[#111111] transition-all duration-500 ${
                        isActive ? "w-[100px] opacity-100" : "w-0 opacity-0"
                      }`}
                    ></div>
                    <div
                      className={`hidden lg:block absolute top-1/2 left-0 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111111] transition-all duration-500 ${
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    ></div>

                    <div className="flex items-start gap-6 relative z-10">
                      {/* Icon */}
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500
                                        ${
                                          isActive
                                            ? "bg-[#111111] text-white rotate-0 shadow-lg"
                                            : "bg-gray-50 text-gray-400 -rotate-12 group-hover:text-gray-900"
                                        }`}
                      >
                        {React.cloneElement(item.icon, {
                          size: 26,
                          strokeWidth: 1.5,
                        })}
                      </div>

                      {/* Text Content */}
                      <div>
                        <h3
                          className={`text-2xl font-serif font-bold mb-3 transition-colors duration-300 ${
                            isActive ? "text-black" : "text-gray-900"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`leading-relaxed transition-all duration-300 ${
                            isActive ? "text-gray-600" : "text-gray-400"
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Subtle background graphic on hover */}
                    <div
                      className={`absolute -bottom-10 -right-10 text-[#111111] opacity-5 transition-transform duration-700 ${
                        isActive ? "scale-150 rotate-12" : "scale-100 rotate-0"
                      }`}
                    >
                      {React.cloneElement(item.icon, {
                        size: 200,
                        strokeWidth: 1,
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* --- SECTION 3: FOOTER CTA (Hand-holding emphasis) --- */}
      <div className="bg-[#111] text-white py-24 px-6 sm:px-12 lg:px-24 relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gray-100 via-[#111] to-[#111]"></div>

        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-8 text-[#111111]">
              <HeartHandshake size={32} />
              <h4 className="text-sm font-bold uppercase tracking-[0.4em]">
                Hand-holding Support
              </h4>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-medium leading-tight mb-6">
              We are always just a call away.
            </h2>
            <p className="text-gray-400 text-lg font-light">
              Please don’t hesitate to reach out. Our dedicated team is ready to
              guide you through every step of the partnership.
            </p>
          </div>

          <div className="flex flex-col gap-6 w-full md:w-auto">
            <a
              href="tel:+919354150547"
              className="group flex items-center justify-between gap-8 bg-white/5 border border-white/10 pl-8 pr-4 py-4 rounded-full hover:bg-[#111111] hover:border-[#111111] transition-all duration-300"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-white/80">
                  Toll-Free
                </p>
                <p className="text-xl font-bold group-hover:text-white">
                  9818555792
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#111111] transition-all">
                <Phone size={18} />
              </div>
            </a>

            <a
              href="mailto:spinejadex@gmail.com"
              className="group flex items-center justify-between gap-8 bg-white/5 border border-white/10 pl-8 pr-4 py-4 rounded-full hover:bg-[#111111] hover:border-[#111111] transition-all duration-300"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-white/80">
                  Email Us
                </p>
                <p className="text-xl font-bold group-hover:text-white">
                  spinejadex@gmail.com
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#111111] transition-all">
                <Mail size={18} />
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealershipCreative;
