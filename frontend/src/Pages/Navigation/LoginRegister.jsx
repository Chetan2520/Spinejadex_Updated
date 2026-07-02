import React, { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

// --- CUSTOM STYLES & FONTS ---
const styleTag = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Mulish:wght@300;400;500;600&display=swap');
    
    .font-royal { font-family: 'Cinzel', serif; }
    .font-modern { font-family: 'Mulish', sans-serif; }
    
    /* Grainy Texture */
    @keyframes grain {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-5%, -10%); }
      20% { transform: translate(-15%, 5%); }
      30% { transform: translate(7%, -25%); }
      40% { transform: translate(-5%, 25%); }
      50% { transform: translate(-15%, 10%); }
      60% { transform: translate(15%, 0%); }
      70% { transform: translate(0%, 15%); }
      80% { transform: translate(3%, 35%); }
      90% { transform: translate(-10%, 10%); }
    }
    
    .bg-grain {
      position: fixed;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
      pointer-events: none;
      animation: grain 8s steps(10) infinite;
      z-index: 50;
      opacity: 0.4;
    }
  `}</style>
);

// --- PREMIUM INPUT COMPONENT WITH EYE ICON ---
const InputGroup = ({
  label,
  type = "text",
  value,
  onChange,
  icon: Icon,
  id,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="input-group relative w-full mb-6 group">
      {/* Left Icon */}
      <div className="absolute left-0 bottom-3 text-gray-400 group-focus-within:text-[#B8860B] transition-colors duration-500">
        {Icon && <Icon size={20} strokeWidth={1.2} />}
      </div>

      {/* Input Field */}
      <input
        id={id}
        type={isPassword ? (showPassword ? "text" : "password") : type}
        required
        value={value}
        onChange={onChange}
        className="peer w-full h-12 pl-8 pr-10 bg-transparent border-b border-gray-200 text-[#1a1a1a] font-modern font-medium tracking-wide placeholder-transparent focus:outline-none transition-all duration-500"
        placeholder={label}
      />

      {/* Floating Label */}
      <label
        htmlFor={id}
        className="absolute left-8 -top-2.5 text-gray-400 text-[10px] font-bold uppercase tracking-[0.15em] transition-all 
        peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal
        peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-[#B8860B] peer-focus:font-bold peer-focus:tracking-[0.15em] cursor-text"
      >
        {label}
      </label>

      {/* Eye Icon Logic (Right Side) */}
      {isPassword && (
        <button
          type="button"
          onClick={handleTogglePassword}
          className="absolute right-0 bottom-3 text-gray-400 hover:text-[#B8860B] transition-colors duration-300 focus:outline-none z-20"
        >
          {showPassword ? (
            <EyeOff size={20} strokeWidth={1.2} />
          ) : (
            <Eye size={20} strokeWidth={1.2} />
          )}
        </button>
      )}

      {/* Bottom Border Animation */}
      <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#B8860B] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-focus-within:w-full"></div>
    </div>
  );
};

const AuthSmooth = () => {
  const [isRegister, setIsRegister] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const overlayImageRef = useRef(null);

  const loginContentRef = useRef(null);
  const registerContentRef = useRef(null);
  const textLoginRef = useRef(null);
  const textRegisterRef = useRef(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Welcome back.", { style: { fontFamily: "Mulish" } });
      navigate("/");
    } catch (err) {
      toast.error(err, { style: { fontFamily: "Mulish" } });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      toast.success("Membership confirmed.", {
        style: { fontFamily: "Mulish" },
      });
      navigate("/");
    } catch (err) {
      toast.error(err, { style: { fontFamily: "Mulish" } });
    }
  };

  useLayoutEffect(() => {
    let mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Very specific Bezier for "Luxury Weight" feel
      const easeType = "cubic-bezier(0.65, 0, 0.35, 1)";
      const duration = 1.1;

      // === DESKTOP ANIMATIONS ( > 1024px ) ===
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline();

        // Hardware Acceleration hints
        gsap.set(overlayRef.current, {
          willChange: "transform, border-radius",
        });

        if (isRegister) {
          // =========================
          // GOING TO REGISTER (Overlay moves LEFT)
          // =========================

          // 1. Move Overlay to Left (0%)
          tl.to(overlayRef.current, {
            xPercent: 0,
            borderRadius: "0px 60px 60px 0px", // Rounded on Right
            duration: duration,
            ease: easeType,
          });

          // 2. Parallax Image Effect
          tl.to(
            overlayImageRef.current,
            {
              xPercent: 0,
              scale: 1.1,
              duration: duration,
              ease: easeType,
            },
            "<",
          );

          // 3. Hide Login Form (Fade out & Slide Left slightly)
          gsap.to(loginContentRef.current, {
            autoAlpha: 0,
            x: -40,
            duration: 0.4,
            ease: "power2.in",
          });

          // 4. Show Register Form (Fade in & Slide from Right)
          gsap.fromTo(
            registerContentRef.current.children,
            { y: 30, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.05,
              delay: 0.5,
              ease: "power3.out",
            },
          );

          // Make visible instantly but transparent first so animation plays
          gsap.set(registerContentRef.current, {
            autoAlpha: 1,
            pointerEvents: "auto",
            x: 0,
            zIndex: 20,
          });
          gsap.set(loginContentRef.current, { pointerEvents: "none" });

          // 5. Overlay Text Swap
          gsap.to(textRegisterRef.current, {
            autoAlpha: 0,
            y: -20,
            duration: 0.3,
          });
          gsap.fromTo(
            textLoginRef.current,
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              delay: 0.5,
              ease: "power3.out",
            },
          );
        } else {
          // =========================
          // GOING TO LOGIN (Overlay moves RIGHT)
          // =========================

          // 1. Move Overlay to Right (122.2%)
          // Calculation: (Container Width - Overlay Width) / Overlay Width
          // Here: (100% - 45%) is remaining space. 55% / 45% = 1.222
          tl.to(overlayRef.current, {
            xPercent: 122.22,
            borderRadius: "60px 0px 0px 60px", // Rounded on Left
            duration: duration,
            ease: easeType,
          });

          // 2. Parallax Image
          tl.to(
            overlayImageRef.current,
            {
              xPercent: -20,
              scale: 1,
              duration: duration,
              ease: easeType,
            },
            "<",
          );

          // 3. Hide Register Form
          gsap.to(registerContentRef.current, {
            autoAlpha: 0,
            x: 40,
            duration: 0.4,
            ease: "power2.in",
          });

          // 4. Show Login Form
          gsap.fromTo(
            loginContentRef.current.children,
            { y: 30, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.05,
              delay: 0.5,
              ease: "power3.out",
            },
          );

          gsap.set(loginContentRef.current, {
            autoAlpha: 1,
            pointerEvents: "auto",
            x: 0,
            zIndex: 20,
          });
          gsap.set(registerContentRef.current, { pointerEvents: "none" });

          // 5. Overlay Text Swap
          gsap.to(textLoginRef.current, { autoAlpha: 0, y: 20, duration: 0.3 });
          gsap.fromTo(
            textRegisterRef.current,
            { autoAlpha: 0, y: -30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              delay: 0.5,
              ease: "power3.out",
            },
          );
        }
      });

      // === MOBILE ANIMATIONS ( < 1024px ) ===
      mm.add("(max-width: 1023px)", () => {
        if (isRegister) {
          gsap.to(loginContentRef.current, {
            autoAlpha: 0,
            display: "none",
            duration: 0.3,
          });
          gsap.fromTo(
            registerContentRef.current,
            { autoAlpha: 0, display: "none", y: 20 },
            { autoAlpha: 1, display: "block", y: 0, duration: 0.5, delay: 0.2 },
          );
        } else {
          gsap.to(registerContentRef.current, {
            autoAlpha: 0,
            display: "none",
            duration: 0.3,
          });
          gsap.fromTo(
            loginContentRef.current,
            { autoAlpha: 0, display: "none", y: 20 },
            { autoAlpha: 1, display: "block", y: 0, duration: 0.5, delay: 0.2 },
          );
        }
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [isRegister]);

  // Initial Setup to prevent FOUC (Flash of Unstyled Content)
  useLayoutEffect(() => {
    // If we start on Login page, ensure Overlay is already on the right
    // This prevents it from "Sliding in" on page refresh
    if (!isRegister && window.innerWidth >= 1024) {
      gsap.set(overlayRef.current, {
        xPercent: 122.22,
        borderRadius: "60px 0px 0px 60px",
      });
      gsap.set(textLoginRef.current, { autoAlpha: 0 });
      gsap.set(textRegisterRef.current, { autoAlpha: 1 });
      gsap.set(loginContentRef.current, { autoAlpha: 1 });
      gsap.set(registerContentRef.current, { autoAlpha: 0 });
    }
  }, []);

  return (
    <>
      {styleTag}
      <Toaster
        position="top-center"
        toastOptions={{ className: "font-modern text-sm" }}
      />
      <div className="bg-grain"></div>

      <div className="w-full min-h-screen bg-[#F2F0E9] flex items-center justify-center p-4 lg:p-8 overflow-hidden relative selection:bg-[#B8860B] selection:text-white">
        {/* Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#E6E2D6] rounded-full blur-[80px] lg:blur-[120px] opacity-60 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#ffffff] rounded-full blur-[80px] lg:blur-[120px] opacity-60 pointer-events-none"></div>

        {/* --- MAIN CARD --- */}
        <div
          ref={containerRef}
          className="relative w-full max-w-[500px] lg:max-w-[1300px] min-h-[600px] lg:min-h-[550px] bg-white rounded-[20px] lg:rounded-[30px] shadow-2xl flex flex-col lg:block overflow-hidden border border-white/60 z-10"
        >
          {/* ================= LOGIN FORM SECTION (Left Side initially) ================= */}
          <div className="w-full lg:w-[55%] h-full flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12 lg:py-0 z-10 lg:absolute lg:top-0 lg:left-0">
            <div
              ref={loginContentRef}
              className="w-full max-w-md mx-auto relative z-20"
            >
              <div className="mb-8 lg:mb-10">
                <h3 className="text-[#B8860B] font-bold text-[10px] lg:text-[11px] uppercase tracking-[0.25em] mb-3">
                  System Access
                </h3>
                <h1 className="text-4xl lg:text-5xl font-royal text-[#1a1a1a] leading-none mb-4">
                  Welcome Back.
                </h1>
                <p className="font-modern text-gray-500 text-sm leading-relaxed">
                  Enter your credentials to access your personalized dashboard.
                </p>
              </div>

              <form onSubmit={handleLogin}>
                <InputGroup
                  id="login-email"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={Mail}
                />
                <InputGroup
                  id="login-pass"
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={Lock}
                />

                <button
                  type="submit"
                  className="group relative w-full h-14 bg-[#1a1a1a] text-white overflow-hidden transition-all duration-300 shadow-xl hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-[#B8860B] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"></div>
                  <span className="relative flex items-center justify-center gap-4 font-modern font-bold uppercase text-[11px] tracking-[0.2em] group-hover:text-white transition-colors z-10">
                    Sign In <ArrowRight size={16} />
                  </span>
                </button>
              </form>

              <div className="mt-8 text-center lg:hidden">
                <p className="font-modern text-sm text-gray-500">
                  Not a member?{" "}
                  <button
                    onClick={() => setIsRegister(true)}
                    className="text-[#B8860B] font-bold hover:underline"
                  >
                    Register Now
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* ================= REGISTER FORM SECTION (Right Side initially - Hidden) ================= */}
          <div className="w-full lg:w-[55%] h-full flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12 lg:py-0 z-10 lg:absolute lg:top-0 lg:right-0 lg:pointer-events-none">
            <div
              ref={registerContentRef}
              className="w-full max-w-md mx-auto lg:opacity-0 hidden lg:block relative z-20"
            >
              <div className="mb-8 lg:mb-10">
                <h3 className="text-[#B8860B] font-bold text-[10px] lg:text-[11px] uppercase tracking-[0.25em] mb-3">
                  New Membership
                </h3>
                <h1 className="text-4xl lg:text-5xl font-royal text-[#1a1a1a] leading-none mb-4">
                  Join the Club.
                </h1>
                <p className="font-modern text-gray-500 text-sm leading-relaxed">
                  Create your profile to unlock full access to our premium
                  services.
                </p>
              </div>

              <form onSubmit={handleRegister}>
                <InputGroup
                  id="reg-name"
                  label="Full Name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  icon={User}
                />
                <InputGroup
                  id="reg-email"
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={Mail}
                />
                <InputGroup
                  id="reg-pass"
                  label="Create Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={Lock}
                />

                <button
                  type="submit"
                  className="group relative w-full h-14 mt-6 lg:mt-8 bg-[#B8860B] text-white overflow-hidden transition-all duration-300 shadow-xl"
                >
                  <div className="absolute inset-0 bg-[#1a1a1a] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"></div>
                  <span className="relative flex items-center justify-center gap-4 font-modern font-bold uppercase text-[11px] tracking-[0.2em] transition-colors z-10">
                    Create Account <ArrowRight size={16} />
                  </span>
                </button>
              </form>

              <div className="mt-8 text-center lg:hidden">
                <p className="font-modern text-sm text-gray-500">
                  Already joined?{" "}
                  <button
                    onClick={() => setIsRegister(false)}
                    className="text-[#1a1a1a] font-bold hover:underline"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* ================= OVERLAY (DESKTOP ONLY) ================= */}
          <div
            ref={overlayRef}
            className="hidden lg:block absolute top-0 h-full z-30 overflow-hidden shadow-[0_0_90px_-20px_rgba(0,0,0,0.25)]"
            // Starts at Left: 0. We use GSAP to push it to the right on load.
            style={{
              left: "0%",
              width: "45%",
              borderRadius: "0px 60px 60px 0px", // Initial Radius (Over Register)
              willChange: "transform, border-radius",
            }}
          >
            <div
              ref={overlayImageRef}
              className="absolute inset-0 w-[150%] h-full -left-[25%]"
            >
              {/* Lightweight Optimized Image */}
              <img
                src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=900&auto=format&fit=crop"
                alt="Luxury Texture"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0f120e] opacity-40 mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60"></div>
            </div>

            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 text-white z-40">
              {/* Text: Switch to Register (Shown when Overlay is on the Left/Register side) */}
              <div
                ref={textRegisterRef}
                className="absolute flex flex-col items-center max-w-[280px]"
              >
                <h2 className="text-4xl font-royal mb-6">Not a member?</h2>
                <p className="font-modern text-xs text-gray-200/90 mb-10 leading-7 tracking-wide border-t border-white/20 pt-6">
                  Experience the epitome of digital luxury. Start your journey
                  with us today.
                </p>
                <button
                  onClick={() => setIsRegister(true)}
                  className="group px-8 py-3.5 border border-white/40 text-white text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-white hover:text-[#1a1a1a] transition-all duration-500 backdrop-blur-md"
                >
                  Register Now
                </button>
              </div>

              {/* Text: Switch to Login (Shown when Overlay is on the Right/Login side) */}
              <div
                ref={textLoginRef}
                className="absolute flex flex-col items-center max-w-[280px] opacity-0 translate-y-5"
              >
                <h2 className="text-4xl font-royal mb-6">Already Joined?</h2>
                <p className="font-modern text-xs text-gray-200/90 mb-10 leading-7 tracking-wide border-t border-white/20 pt-6">
                  To keep connected with your premium timeline, please login.
                </p>
                <button
                  onClick={() => setIsRegister(false)}
                  className="group px-8 py-3.5 border border-white/40 text-white text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-white hover:text-[#1a1a1a] transition-all duration-500 backdrop-blur-md"
                >
                  <span className="flex items-center gap-2">
                    <ArrowLeft size={14} /> Sign In
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthSmooth;
