import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus, Phone, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const shippingFaqData = [
  {
    id: "01",
    question: "IS YOUR SHIPPING IMPACTED DUE TO COVID?",
    answer: "Yes, we have resumed deliveries as per the guidelines provided by the Government of India. Considering the extensive restrictions in effect, deliveries to certain pin codes may be restricted or delayed.",
  },
  {
    id: "02",
    question: "WHAT ARE THE LOCATIONS YOU DELIVER TO?",
    answer: "We deliver PAN India. For more details, please write us @ spinejadex@gmail.com or call our helpline: +91 9818555792.",
  },
  {
    id: "03",
    question: "WHAT ARE YOUR DELIVERY TIMES?",
    answer: "Standard Delivery times: Haryana, Delhi, Punjab, Uttar Pradesh, Himachal Pradesh, Chandigarh, Uttarakhand, Jammu & Kashmir, Rajasthan: 6 – 8 Days. Andhra Pradesh, Tamil Nadu, Karnataka, Kerala, Puducherry, Lakshadweep: 4 – 6 Days. Sikkim, Assam, Meghalaya, Arunachal Pradesh, Mizoram, Manipur, Tripura, Nagaland: 6 – 8 Days. Goa, Dadra & Nagar Haveli, Gujarat, Maharashtra, Daman & Diu: 4 – 6 Days. Madhya Pradesh, Chhattisgarh, Jharkhand: 5 – 7 Days. West Bengal, Odisha, Bihar: 5 – 7 Days. Andaman & Nicobar Islands: 10 – 13 Days. Packages are delivered between 09:00 - 19:00 from Monday to Saturday. There are no deliveries on Sunday and public holidays.",
  },
  {
    id: "04",
    question: "DO YOU OFFER FREE SHIPPING?",
    answer: "Yes, we do. All orders are eligible for free delivery.",
  },
  {
    id: "05",
    question: "WHAT SHOULD I DO WHEN I RECEIVE MY DELIVERY?",
    answer: "All Spine Jadex Healthcare packages are perfectly sealed at the warehouse before they are shipped to you. Upon receipt, please check the external condition of the package/box to see if there are signs of damage, or if the package has been opened during transit. We request you not to sign and accept if you are concerned about the condition of the shipment. Instead, hand the package back to the courier and we will replace the items for you within a few days. If you find that the product in the box is tampered with or missing when you open the package, please contact Spine Jadex Healthcare Customer Service at +91 9818555792 within 24 hours of receiving the shipment.",
  },
  {
    id: "06",
    question: "ARE IN-TRANSIT PRODUCTS INSURED?",
    answer: "All In-transit items are insured. If you feel an item is damaged on opening, we would request you not to accept the item and report back to us immediately by contacting Spine Jadex Healthcare Customer Service.",
  },
  {
    id: "07",
    question: "CAN I MODIFY MY DELIVERY ADDRESS?",
    answer: "Please contact our delivery partners or Spine Jadex Healthcare customer service to get help on such issues.",
  },
  {
    id: "08",
    question: "WHAT CAN I DO IF THE PACKAGE WAS DELIVERED TO THE WRONG PERSON?",
    answer: "Please contact our delivery partners or Spine Jadex Healthcare customer service to get help on such issues.",
  },
];

const ShippingFAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".sidebar-content", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
      );
      gsap.fromTo(".faq-item", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", delay: 0.3 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-[#FAFAFA] text-gray-900 font-sans selection:bg-black selection:text-white min-h-screen">
      <div className="flex flex-col lg:flex-row">
        {/* --- Left Side: Header --- */}
        <div className="w-full lg:w-[40%] bg-white lg:h-[calc(100vh-60px)] lg:sticky lg:top-[60px] border-r border-gray-100 flex flex-col justify-between p-8 sm:p-12 lg:p-20">
          <div>
            <h4 className="sidebar-content text-xs font-bold uppercase tracking-[0.3em] text-[#C8AA6E] mb-6">
              Delivery & Logistics
            </h4>
            <h1 className="sidebar-content text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[0.95] tracking-tight mb-8">
              Shipping <br /> FAQ
            </h1>
            <p className="sidebar-content text-gray-500 leading-relaxed max-w-sm">
              Find answers to frequently asked questions about shipping rates, zones, timelines, and transit insurance.
            </p>
          </div>

          <div className="sidebar-content mt-12 lg:mt-0 space-y-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Direct Support</p>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-[#C8AA6E]" />
                <span className="text-2xl font-serif">+91 9818555792</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Official</p>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-[#C8AA6E]" />
                <a href="mailto:spinejadex@gmail.com" className="text-lg underline decoration-gray-300 hover:text-[#C8AA6E] transition-colors">
                  spinejadex@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* --- Right Side: FAQ Content --- */}
        <div className="w-full lg:w-[60%] bg-[#FAFAFA] p-6 sm:p-12 lg:p-24 min-h-screen">
          <div className="max-w-3xl mx-auto">
            <div className="mb-16">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Customer Support</h2>
              <h3 className="text-3xl font-serif">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-4">
              {shippingFaqData.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className={`faq-item group cursor-pointer border border-gray-200 bg-white rounded-xl transition-all duration-500 overflow-hidden ${openIndex === index ? "shadow-xl ring-1 ring-black/5" : "hover:border-gray-300"}`}
                >
                  <div className="p-4 lg:p-8 flex gap-6 items-start justify-between">
                    <div className="flex gap-6 items-start">
                      <span className={`text-sm font-bold uppercase tracking-widest mt-1 transition-colors duration-300 ${openIndex === index ? "text-[#C8AA6E]" : "text-gray-300"}`}>
                        {item.id}
                      </span>
                      <h4 className={`text-base lg:text-xl font-serif font-medium leading-snug transition-colors duration-300 ${openIndex === index ? "text-black" : "text-gray-600 group-hover:text-black"}`}>
                        {item.question}
                      </h4>
                    </div>
                    <div className="shrink-0 mt-1">
                      {openIndex === index ? <Minus size={20} className="text-[#C8AA6E]" /> : <Plus size={20} className="text-gray-300 group-hover:text-black" />}
                    </div>
                  </div>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="px-8 pb-8 pl-[4.5rem] pt-4 lg:pt-0">
                        <p className="text-gray-500 leading-relaxed font-light text-base md:text-lg border-l-2 border-[#C8AA6E]/20 pl-6">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingFAQPage;
