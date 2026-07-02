import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wrench, Truck, ArrowRight, Headphones } from "lucide-react";

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const CommitmentSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(
    () => {
      const section = sectionRef.current;

      // Animate Title
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        },
      );

      // Animate Cards (Staggered)
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
          },
        },
      );
    },
    { scope: sectionRef },
  );

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <div
      ref={sectionRef}
      className="bg-black min-h-screen text-white px-6 pt-20 md:px-16 overflow-hidden font-sans"
    >
      {/* Top Divider & Small Text */}
      <div className="w-full border-t border-gray-800 mb-4 relative">
        <span className="absolute top-2 left-0 text-xs text-gray-500 tracking-widest uppercase">
          SEC.
        </span>
      </div>

      <div className="flex flex-col lg:flex-row mt-16 gap-12 lg:gap-8">
        {/* Left Side: Main Heading */}
        <div className="lg:w-1/3">
          <h2
            ref={titleRef}
            className="text-2xl md:text-3xl font-bold text-zinc-700 tracking-wide uppercase sticky top-20"
          >
            Our Commitment
          </h2>
        </div>

        {/* Right Side: Content Grid */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Card 1: Customer Service */}
          <div
            ref={addToRefs}
            className="flex flex-col items-start space-y-6 group"
          >
            <div className="text-white">
              <Headphones className="w-8 h-8 lg:w-12 lg:h-12" strokeWidth={1.5} />
            </div>

            <h3 className="text-xl font-bold text-white tracking-wide">
              Customer Service First
            </h3>

            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Our employees are professional, well trained, skilled, and
              customer-centric. They will ensure that you get the right
              information and guide you in every aspect related to our product
              that suits you. You can consult them while choosing the right
              product that will meet your budget and your requirements at the
              same time.
            </p>

            {/* <button className="mt-4 px-18 py-7 border border-gray-700 text-sm hover:bg-white hover:text-black hover:border-white transition-all duration-300 ease-in-out uppercase tracking-wider">
              Know More
            </button> */}
          </div>

          {/* Card 2: Free Shipping */}
          <div
            ref={addToRefs}
            className="flex flex-col items-start space-y-6 group"
          >
            <div className="text-white">
              <Truck className="w-8 h-8 lg:w-12 lg:h-12" strokeWidth={1.5} />
            </div>

            <h3 className="text-xl font-bold text-white tracking-wide">
              Free Shipping & Installation
            </h3>

            <div className="text-gray-400 leading-relaxed text-sm md:text-base space-y-4">
              <p>
                We offer free shipping and installation to all our Customers
                regardless of price, across the country. We are here to solve
                your queries, please don’t hesitate to call us at
              </p>

              <div className="flex flex-col gap-1">
                <p>
                  Toll-free number –{" "}
                  <a
                    href="tel:+919354150547"
                    className="text-white hover:underline decoration-gray-500 underline-offset-4"
                  >
                    9818555792
                  </a>
                </p>
                <p>
                  or email us at{" "}
                  <a
                    href="mailto:spinejadex@gmail.com"
                    className="text-white hover:underline decoration-gray-500 underline-offset-4"
                  >
                    spinejadex@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* <button className="mt-4 px-18 py-7 border border-gray-700 text-sm hover:bg-white hover:text-black hover:border-white transition-all duration-300 ease-in-out uppercase tracking-wider">
              Know More
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommitmentSection;
