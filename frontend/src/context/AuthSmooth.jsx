import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Import Navigation
import { useAuth } from "../../context/AuthContext"; // Correct Import
import toast, { Toaster } from "react-hot-toast"; // Import Toast

// --- Font & Style Injection ---
const styleTag = (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,500;0,700;1,500&display=swap');
    .font-serif-display { font-family: 'Playfair Display', serif; }
    .font-sans-body { font-family: 'Manrope', sans-serif; }
  `}</style>
);

const AuthSmooth = () => {
  const [isRegister, setIsRegister] = useState(false);

  // --- FIXED: Use the Custom Hook instead of require() ---
  const { login, register } = useAuth(); 
  const navigate = useNavigate(); 

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const containerRef = useRef(null);
  const loginFormRef = useRef(null);
  const registerFormRef = useRef(null);
  const overlayRef = useRef(null);
  const overlayImageRef = useRef(null);
  const textToRegisterRef = useRef(null);
  const textToLoginRef = useRef(null);

  // --- Handle Login ---
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success("Login Successful!");
      navigate("/"); // Redirect to Home
    } catch (err) {
      toast.error("Invalid Credentials or Server Error");
    }
  };

  // --- Handle Register ---
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      toast.success("Account Created Successfully!");
      navigate("/"); // Redirect to Home
    } catch (err) {
      toast.error("Registration Failed");
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // "Power4.inOut" is the secret to premium, heavy-feeling animations
      const tl = gsap.timeline({
        defaults: { duration: 1.0, ease: "power4.inOut" },
      });

      if (isRegister) {
        // --- ANIMATE TO REGISTER STATE (Overlay Moves Left) ---
        tl.to(overlayRef.current, {
          left: "0%",
          borderRadius: "20px 100px 100px 20px", 
        });

        tl.to(overlayImageRef.current, { x: 0, scale: 1.05 }, "<");

        gsap.to(loginFormRef.current, {
          autoAlpha: 0,
          x: -30,
          duration: 0.4,
          pointerEvents: "none",
        });
        gsap.fromTo(
          registerFormRef.current,
          { autoAlpha: 0, x: 30, pointerEvents: "none" },
          {
            autoAlpha: 1,
            x: 0,
            pointerEvents: "auto",
            duration: 0.6,
            delay: 0.4,
          }
        );

        gsap.to(textToRegisterRef.current, {
          autoAlpha: 0,
          y: -20,
          duration: 0.3,
        });
        gsap.fromTo(
          textToLoginRef.current,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.4 }
        );
      } else {
        // --- ANIMATE TO LOGIN STATE (Overlay Moves Right) ---
        tl.to(overlayRef.current, {
          left: "50%",
          borderRadius: "100px 20px 20px 100px", 
        });

        tl.to(overlayImageRef.current, { x: "-15%", scale: 1 }, "<");

        gsap.to(registerFormRef.current, {
          autoAlpha: 0,
          x: 30,
          duration: 0.4,
          pointerEvents: "none",
        });
        gsap.fromTo(
          loginFormRef.current,
          { autoAlpha: 0, x: -30, pointerEvents: "none" },
          {
            autoAlpha: 1,
            x: 0,
            pointerEvents: "auto",
            duration: 0.6,
            delay: 0.4,
          }
        );

        gsap.to(textToLoginRef.current, { autoAlpha: 0, y: 20, duration: 0.3 });
        gsap.fromTo(
          textToRegisterRef.current,
          { autoAlpha: 0, y: -20 },
          { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.4 }
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, [isRegister]);

  const InputGroup = ({ label, type = "text", value, onChange }) => (
    <div className="group relative w-full mb-6">
      <input
        type={type}
        required
        value={value}
        onChange={onChange}
        className="peer w-full h-12 bg-transparent border-b border-gray-300 text-gray-800 font-sans-body placeholder-transparent focus:outline-none focus:border-[#C8AA6E] transition-all duration-300"
        placeholder={label}
      />
      <label className="absolute left-0 -top-3.5 text-gray-400 text-xs font-semibold uppercase tracking-wider transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:font-normal peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#C8AA6E] peer-focus:font-semibold cursor-text">
        {label}
      </label>
    </div>
  );

  return (
    <>
      {styleTag}
      {/* Toast Notifications */}
      <Toaster position="top-center" /> 
      
      <div className="w-full min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 overflow-hidden relative">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#E0D4B5] rounded-full blur-[150px] opacity-40 pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-gray-200 rounded-full blur-[100px] opacity-60 pointer-events-none" />

        <div
          ref={containerRef}
          className="relative w-full max-w-[1000px] min-h-[640px] bg-white rounded-[30px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] flex overflow-hidden border border-white"
        >
          {/* LOGIN FORM */}
          <div
            ref={loginFormRef}
            className="absolute top-0 left-0 w-1/2 h-full flex flex-col justify-center px-12 md:px-16 z-10"
          >
            <div className="mb-10">
              <span className="text-[#C8AA6E] font-bold text-[10px] uppercase tracking-[0.3em] block mb-3">
                Welcome Back
              </span>
              <h1 className="text-5xl font-serif-display text-gray-900 leading-tight">
                Sign In
              </h1>
            </div>

            <form className="mt-2" onSubmit={handleLogin}>
              <InputGroup
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputGroup
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="flex justify-between items-center mt-4 mb-8">
                <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer hover:text-gray-800 transition-colors">
                  <input type="checkbox" className="accent-[#C8AA6E]" />{" "}
                  Remember me
                </label>
                <a href="#" className="text-xs text-gray-400 hover:text-[#C8AA6E] transition-colors border-b border-transparent hover:border-[#C8AA6E] pb-0.5">
                  Forgot Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full h-14 bg-[#111] text-white rounded-xl font-bold uppercase text-xs tracking-[0.2em] hover:bg-[#C8AA6E] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                Log In
              </button>
            </form>
          </div>

          {/* REGISTER FORM */}
          <div
            ref={registerFormRef}
            className="absolute top-0 right-0 w-1/2 h-full flex flex-col justify-center px-12 md:px-16 z-10 opacity-0 pointer-events-none"
          >
            <div className="mb-10">
              <span className="text-[#C8AA6E] font-bold text-[10px] uppercase tracking-[0.3em] block mb-3">
                Start Journey
              </span>
              <h1 className="text-5xl font-serif-display text-gray-900 leading-tight">
                Create Account
              </h1>
            </div>

            <form className="mt-2" onSubmit={handleRegister}>
              <InputGroup
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <InputGroup
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <InputGroup
                label="Create Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="submit"
                className="w-full h-14 mt-8 bg-[#C8AA6E] text-white rounded-xl font-bold uppercase text-xs tracking-[0.2em] hover:bg-[#111] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                Sign Up
              </button>
            </form>
          </div>

          {/* SLIDING OVERLAY */}
          <div
            ref={overlayRef}
            className="absolute top-0 w-1/2 h-full z-20 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.15)]"
            style={{ left: "50%", borderRadius: "100px 20px 20px 100px" }}
          >
            <div
              ref={overlayImageRef}
              className="absolute inset-0 w-[150%] h-full -left-[15%]"
            >
              <img
                src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&auto=format&fit=crop&q=60"
                alt="Luxury Texture"
                className="w-full h-full object-cover brightness-[0.7]"
              />
              <div className="absolute inset-0 bg-[#C8AA6E] mix-blend-overlay opacity-40"></div>
              <div className="absolute inset-0 bg-black/20"></div>
            </div>

            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 text-white z-30">
              <div ref={textToRegisterRef} className="absolute flex flex-col items-center">
                <h2 className="text-4xl font-serif-display italic mb-4">Hello, Friend!</h2>
                <p className="font-sans-body text-sm text-gray-100/80 mb-8 max-w-[240px] leading-relaxed">
                  Enter your personal details and start your journey with our premium collection.
                </p>
                <button
                  onClick={() => setIsRegister(true)}
                  className="group px-8 py-3 border border-white/40 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
                >
                  Register <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div ref={textToLoginRef} className="absolute flex flex-col items-center opacity-0 translate-y-5">
                <h2 className="text-4xl font-serif-display italic mb-4">Welcome Back!</h2>
                <p className="font-sans-body text-sm text-gray-100/80 mb-8 max-w-[240px] leading-relaxed">
                  To keep connected with us please login with your personal info.
                </p>
                <button
                  onClick={() => setIsRegister(false)}
                  className="group px-8 py-3 border border-white/40 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
                >
                  <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Sign In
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