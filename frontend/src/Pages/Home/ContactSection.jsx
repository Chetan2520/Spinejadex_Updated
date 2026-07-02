import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import axios from "axios";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const imageContainerRef = useRef(null);
  const bgTextRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState(""); // loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/contacts`, formData);
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    } catch (error) {
      console.error(error);
      setStatus("error");
      setTimeout(() => setStatus(""), 3000);
    }
  };

  useEffect(() => {
    const el = sectionRef.current;

    let ctx = gsap.context(() => {
      // 1. Background Big Text Parallax (Slow scroll effect)
      gsap.to(bgTextRef.current, {
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2. Image Reveal Animation (Diagonal Wipe)
      gsap.fromTo(
        imageContainerRef.current,
        { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }, // Hidden (Right side)
        {
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)", // Visible (Slanted shape)
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 70%" },
        },
      );

      // 3. Form Content Stagger
      const formElements = formRef.current.querySelectorAll(".anim-item");
      gsap.fromTo(
        formElements,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.5, // Wait for image to start
          scrollTrigger: { trigger: el, start: "top 70%" },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full bg-neutral-50 overflow-hidden font-sans"
    >
      {/* --- Main Content Section (Form & Image) --- */}
      <div className="flex flex-col lg:flex-row min-h-screen relative">
        {/* --- Background Decorative Text (Watermark) --- */}
        <div
          ref={bgTextRef}
          className="absolute top-10 left-0 w-full text-[12rem] leading-none font-black text-gray-200/50 pointer-events-none whitespace-nowrap z-0 select-none hidden lg:block"
        >
          GET IN TOUCH
        </div>

        {/* --- Left Side: Form & Info --- */}
        <div className="w-full lg:w-1/2 mt-10 lg:mt-0 flex items-center justify-center p-8 lg:p-20 z-10 relative">
          <div ref={formRef} className="w-full max-w-lg">
            <h2 className="anim-item hidden lg:block text-sm font-bold tracking-[0.2em] text-gray-500 uppercase mb-4">
              Contact Us
            </h2>
            <h1 className="anim-item text-3xl lg:text-5xl font-black text-gray-900 mb-2 uppercase">
              Let's Start a
            </h1>
            <h1 className="anim-item text-3xl lg:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-gray-900 to-gray-500 mb-10 uppercase italic">
              Conversation
            </h1>

            <form className="space-y-8" onSubmit={handleSubmit}>
              {/* Name Input */}
              <div className="anim-item relative group">
                <input
                  type="text"
                  placeholder=" "
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="block w-full py-4 px-0 text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-black peer transition-colors duration-300"
                />
                <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Your Name
                </label>
              </div>

              {/* Email Input */}
              <div className="anim-item relative group">
                <input
                  type="email"
                  placeholder=" "
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="block w-full py-4 px-0 text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-black peer transition-colors duration-300"
                />
                <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Email Address
                </label>
              </div>

              {/* Phone Input */}
              <div className="anim-item relative group">
                <input
                  type="tel"
                  placeholder=" "
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="block w-full py-4 px-0 text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-black peer transition-colors duration-300"
                />
                <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Phone Number
                </label>
              </div>

              {/* Message Input */}
              <div className="anim-item relative group">
                <textarea
                  rows="3"
                  placeholder=" "
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="block w-full py-4 px-0 text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-black peer transition-colors duration-300 resize-none"
                ></textarea>
                <label className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-left peer-focus:left-0 peer-focus:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                  Tell us about your needs
                </label>
              </div>

              {/* Submit Button */}
              <div className="anim-item pt-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`group relative px-8 py-4 bg-gray-900 text-white font-bold uppercase tracking-wider overflow-hidden disabled:bg-gray-400 disabled:cursor-not-allowed ${
                    status === "loading" ? "opacity-80" : ""
                  }`}
                >
                  <div className="relative z-10 flex items-center gap-2">
                    {status === "loading" && (
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    )}
                    <span className="group-hover:text-black transition-colors duration-300">
                      {status === "loading"
                        ? "Sending..."
                        : status === "success"
                          ? "Message Sent!"
                          : status === "error"
                            ? "Failed. Retry?"
                            : "Send Message"}
                    </span>
                  </div>
                  <div className="absolute inset-0 h-full w-full bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-in-out"></div>
                </button>
              </div>
            </form>

            {/* Quick Contact Info */}
            <div className="anim-item mt-16 grid grid-cols-2 gap-8 text-sm text-gray-600">
              <div>
                <p className="font-bold text-black uppercase mb-1">Call Us</p>
                <p>9354150547, 9999932705</p>
              </div>
              <div>
                <p className="font-bold text-black uppercase mb-1">Email Us</p>
                <p>spinejadex@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Right Side: Image with Creative Cut --- */}
        <div className="w-full lg:w-1/2 h-[500px] lg:h-auto relative z-10">
          <div
            ref={imageContainerRef}
            className="w-full h-full absolute inset-0 bg-black"
            style={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }} // Initial state for JS fallback
          >
            {/* Dark Overlay for text contrast if needed */}
            <div className="absolute inset-0  z-10"></div>

            <img
              src="/changelife.jpg"
              alt="Office Contact"
              className="w-full h-full object-contain"
            />

            {/* Floating Address Card on Image */}
            <div className="absolute bottom-10 right-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-6 max-w-xs text-white hidden md:block">
              <h4 className="font-bold uppercase tracking-wide mb-2">
                Headquarters
              </h4>
              <p className="text-sm text-gray-200 leading-relaxed">
                126A Baldev Park, Parwana Road,
                <br />
                Delhi 110051
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- Full Width Map Section --- */}
      <div className="w-full h-[400px] lg:h-[600px] relative z-10 bg-gray-100 border-t border-gray-200">
        <iframe
          title="Google Maps"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          src="https://maps.google.com/maps?q=126A%20Baldev%20Park,%20Parwana%20Road,%20Delhi%20110051&t=&z=15&ie=UTF8&iwloc=&output=embed"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactSection;
