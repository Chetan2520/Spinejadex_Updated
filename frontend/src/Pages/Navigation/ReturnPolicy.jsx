import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus, Phone, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const returnPolicyData = [
  {
    id: "01",
    question: "What is your replacement policy, and do you accept product returns?",
    answer: "At Spine Jadex, we stand behind the global standard of our products and are committed to ensuring a seamless ownership experience. Should any manufacturing defect or transit-related damage be identified within 5 days of delivery, customers should send written intimation to Spine Jadex, along with complete proof and visual documentation (images & video) of the problem. To qualify for replacement, the product must remain unused, in original condition, and be returned with all packaging, tags, and documentation intact. Following inspection by Spine Jadex's service personnel, the company reserves the right to decide the best-fit replacement, which may involve replacing the product either partially or entirely. Please note: product returns are not offered under any circumstances.",
  },
  {
    id: "02",
    question: "What documentation is required for the replacement request to be eligible?",
    answer: "Customers must provide clear proof of the issue, including high-quality images and videos that clearly show the defect, damage, or incorrect product(s) received. All documentation must be submitted for Spine Jadex to assess and approve the replacement request.",
  },
  {
    id: "03",
    question: "What are the packaging requirements for sending a product back for replacement?",
    answer: "To be eligible for a replacement, all criteria outlined in Question 1 must be fully met. Replacement requests will be processed only after Spine Jadex reviews the submitted documentation (including images and videos) and confirms approval. As this is a heavyweight product, professional-grade repackaging is mandatory. The product must be securely repacked by certified packing professionals using the original branded packaging and in the same configuration as received. Spine Jadex will verify and approve the repackaging process via video confirmation before pickup to ensure final eligibility.",
  },
  {
    id: "04",
    question: "Does Spine Jadex offer refunds?",
    answer: "At Spine Jadex, we take pride in delivering high-quality, rigorously tested products that meet the highest industry standards. As a standard policy across premium electronics, refunds are not offered under any circumstances. All eligible post-sale concerns are addressed through our structured replacement process, subject to inspection and approval of Questions 1 (replacement policy), 2 (required documentation), and 3 (professional-grade repackaging).",
  },
  {
    id: "05",
    question: "How can I request a replacement for my order?",
    answer: "To initiate a replacement request, customers must contact Spine Jadex within 5 days of delivery by writing to spinejadex@gmail.com. Our team will guide you through the necessary steps, including product assessment and professional packaging support.",
  },
  {
    id: "06",
    question: "Can I get a replacement for products bought under a promotion or offer?",
    answer: "Yes. Products purchased during a promotion, scheme, or offer are eligible for replacement, subject to stock availability. Requests must also meet the standard criteria outlined in Questions 1 (replacement policy), 2 (required documentation), and 3 (professional-grade repackaging).",
  },
  {
    id: "07",
    question: "How long does it take to process a replacement?",
    answer: "Once your request is approved and the returned product is received in proper condition, processing begins within 7 business days. This timeline covers inspection, quality verification, and dispatch of your replacement. Actual delivery may vary slightly based on your location and logistics.",
  },
  {
    id: "08",
    question: "How do I cancel my order?",
    answer: "Orders can only be cancelled before they are dispatched. To cancel, please contact us at spinejadex@gmail.com. Cancellations depend on live order status at the time of request and will not be accepted once the product has shipped.",
  },
];

const ReturnPolicyPage = () => {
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
              Our Policies
            </h4>
            <h1 className="sidebar-content text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[0.95] tracking-tight mb-8">
              Return <br /> Policy
            </h1>
            <p className="sidebar-content text-gray-500 leading-relaxed max-w-sm">
              Read our replacement policy and guidelines for products purchased from Spine Jadex.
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

        {/* --- Right Side: Policy Content --- */}
        <div className="w-full lg:w-[60%] bg-[#FAFAFA] p-6 sm:p-12 lg:p-24 min-h-screen">
          <div className="max-w-3xl mx-auto">
            <div className="mb-16">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Customer Guidelines</h2>
              <h3 className="text-3xl font-serif">Replacement & Returns FAQ</h3>
            </div>

            <div className="space-y-4">
              {returnPolicyData.map((item, index) => (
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

export default ReturnPolicyPage;