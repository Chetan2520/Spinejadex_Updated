import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MessageSquare, LifeBuoy, ShoppingBag, Wrench, X, ArrowRight, Paperclip } from 'lucide-react';

const departments = [
  {
    id: "01",
    title: "Feedback",
    sub: "Complaints & Suggestions",
    icon: <MessageSquare strokeWidth={1} size={40} />,
    desc: "Your opinion shapes our future. Let us know how we can improve.",
    image: "https://plus.unsplash.com/premium_photo-1682309504951-43bae484e04d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlZWRiYWNrfGVufDB8fDB8fHww"
  },
  {
    id: "02",
    title: "Support",
    sub: "Technical Assistance",
    icon: <LifeBuoy strokeWidth={1} size={40} />,
    desc: "Facing a glitch? Our engineers are ready to resolve it immediately.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Sales Enquiry",
    sub: "New Purchases",
    icon: <ShoppingBag strokeWidth={1} size={40} />,
    desc: "Experience luxury. Get a quote for our latest massage chairs.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "Installation",
    sub: "Setup & Scheduling",
    icon: <Wrench strokeWidth={1} size={40} />,
    desc: "Book a slot for seamless installation and product demonstration.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  }
];

const TicketRaisedCreative = () => {
  const [selectedDept, setSelectedDept] = useState(null);
  const drawerRef = useRef(null);
  const overlayRef = useRef(null);

  // --- Animation Logic ---
  useEffect(() => {
    // Entrance Animation for Cards
    gsap.fromTo(".dept-card",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  useEffect(() => {
    if (selectedDept !== null) {
      // Open Drawer
      document.body.style.overflow = 'hidden'; // Stop scrolling
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.5, display: "block" });
      gsap.fromTo(drawerRef.current, 
        { x: "100%" },
        { x: "0%", duration: 0.8, ease: "expo.out" }
      );
      // Stagger Form Elements
      gsap.fromTo(".form-element",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, delay: 0.3 }
      );
    } else {
      // Close Drawer
      document.body.style.overflow = 'auto';
      gsap.to(drawerRef.current, { x: "100%", duration: 0.5, ease: "power3.in" });
      gsap.to(overlayRef.current, { 
        opacity: 0, 
        duration: 0.5, 
        onComplete: () => gsap.set(overlayRef.current, { display: "none" }) 
      });
    }
  }, [selectedDept]);

  return (
    <div className="relative w-full min-h-screen bg-[#FDFDFD] text-gray-900 font-sans overflow-hidden">
      
      {/* --- Background Noise Texture (Tactile Feel) --- */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/stardust.png")` }}></div>

      {/* --- Main Gallery View --- */}
      <div className="relative z-10 px-6 sm:px-12 lg:px-24 py-20 min-h-screen flex flex-col justify-center">
        
        <div className="mb-20">
            <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-gray-400 mb-4">Concierge Services</h4>
            <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight">
                How can we <br/> <span className="italic text-gray-400">assist you today?</span>
            </h1>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
                <div 
                    key={index}
                    onClick={() => setSelectedDept(index)}
                    className="dept-card group relative h-[400px] border border-gray-200 bg-white p-8 flex flex-col justify-between cursor-pointer hover:shadow-2xl hover:border-black transition-all duration-500 overflow-hidden"
                >
                    {/* Hover Image Reveal */}
                    <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out z-0">
                        <img src={dept.image} alt={dept.title} className="w-full h-full object-cover opacity-60" />
                    </div>

                    <div className="relative z-10 flex justify-between items-start">
                        <span className="text-sm font-bold border border-gray-200 group-hover:border-white/20 rounded-full px-3 py-1 group-hover:text-white transition-colors">{dept.id}</span>
                        <div className="text-gray-300 group-hover:text-white transition-colors">{dept.icon}</div>
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-2xl font-serif font-medium mb-2 group-hover:text-white transition-colors">{dept.title}</h3>
                        <p className="text-xs uppercase tracking-widest text-gray-400 group-hover:text-gray-300 transition-colors mb-6">{dept.sub}</p>
                        
                        <div className="w-10 h-10 rounded-full border border-gray-300 group-hover:border-white group-hover:bg-white flex items-center justify-center transition-all duration-300">
                             <ArrowRight size={16} className="text-gray-400 group-hover:text-black" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>


      {/* --- The "Drawer" (Modal Overlay) --- */}
      <div ref={overlayRef} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 hidden opacity-0" onClick={() => setSelectedDept(null)}></div>
      
      <div 
        ref={drawerRef}
        className="fixed top-0 right-0 w-full md:w-[600px] h-full bg-white z-50 shadow-2xl transform translate-x-full flex flex-col"
      >
        {selectedDept !== null && (
            <>
                {/* Drawer Header (Image) */}
                <div className="relative h-64 shrink-0 overflow-hidden">
                    <img src={departments[selectedDept].image} alt="Header" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-10 text-white">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#C8AA6E] mb-2">{departments[selectedDept].sub}</p>
                        <h2 className="text-4xl font-serif">{departments[selectedDept].title}</h2>
                    </div>
                    
                    {/* Close Button */}
                    <button 
                        onClick={() => setSelectedDept(null)}
                        className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Drawer Body (Form) */}
                <div className="flex-1 overflow-y-auto p-10 bg-[#FAFAFA]">
                    <p className="form-element text-gray-500 mb-8 leading-relaxed">
                        {departments[selectedDept].desc} Please fill out the form below.
                    </p>

                    <form className="space-y-8">
                        <div className="form-element group relative">
                            <input type="text" placeholder=" " className="peer w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                            <label className="absolute left-0 top-3 text-gray-400 text-sm peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-black transition-all pointer-events-none">Full Name</label>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6">
                            <div className="form-element group relative">
                                <input type="email" placeholder=" " className="peer w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                <label className="absolute left-0 top-3 text-gray-400 text-sm peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-black transition-all pointer-events-none">Email</label>
                            </div>
                            <div className="form-element group relative">
                                <input type="tel" placeholder=" " className="peer w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                                <label className="absolute left-0 top-3 text-gray-400 text-sm peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-black transition-all pointer-events-none">Mobile</label>
                            </div>
                        </div>

                        {/* Conditional Field */}
                        <div className="form-element group relative">
                            <input type="text" placeholder=" " className="peer w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors" />
                            <label className="absolute left-0 top-3 text-gray-400 text-sm peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-black transition-all pointer-events-none">
                                {selectedDept === 3 ? "Installation Address" : "Subject / Model No"}
                            </label>
                        </div>

                        <div className="form-element group relative">
                            <textarea rows="3" placeholder=" " className="peer w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors resize-none"></textarea>
                            <label className="absolute left-0 top-3 text-gray-400 text-sm peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-black transition-all pointer-events-none">Additional Details</label>
                        </div>

                        {/* File Upload (Not for Sales) */}
                        {selectedDept !== 2 && (
                             <div className="form-element flex items-center gap-3 py-4 border border-dashed border-gray-300 rounded-lg justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                                <Paperclip size={18} className="text-gray-500" />
                                <span className="text-sm text-gray-600">Attach Reference Image</span>
                            </div>
                        )}

                        <div className="form-element pt-4">
                            <button type="button" className="w-full bg-black text-white font-bold uppercase tracking-[0.2em] py-5 hover:bg-gray-800 transition-colors">
                                Submit Ticket
                            </button>
                        </div>
                    </form>
                </div>
            </>
        )}
      </div>

    </div>
  );
};

export default TicketRaisedCreative;