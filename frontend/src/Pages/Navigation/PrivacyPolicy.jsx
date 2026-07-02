import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PrivacyPolicyPage = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".sidebar-content", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
      );
      gsap.fromTo(".policy-section", 
        { y: 40, opacity: 0 }, 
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
              Security & Transparency
            </h4>
            <h1 className="sidebar-content text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[0.95] tracking-tight mb-8">
              Privacy <br /> Policy
            </h1>
            <p className="sidebar-content text-gray-500 leading-relaxed max-w-sm">
              Read how Spine Jadex collects, uses, and protects your personal information.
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
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="mb-16">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">Legal Documentation</h2>
              <h3 className="text-3xl font-serif text-gray-900 border-b border-gray-200 pb-4">Data Usage & Protection Policy</h3>
            </div>

            {/* --- Section 1 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">1. Privacy Policy Overview</h3>
              <p className="text-gray-600 leading-relaxed">
                Spine Jadex Healthcare (“us”, “we”, or “our”) operates the spinejadex.com website and the Spine Jadex Healthcare mobile application (the “Service”).
              </p>
              <p className="text-gray-600 leading-relaxed">
                This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, terms used in this Privacy Policy have the same meanings as in our Terms and Conditions.
              </p>
            </section>

            {/* --- Section 2 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">2. Information Collection and Use</h3>
              <p className="text-gray-600 leading-relaxed">
                We collect several different types of information for various purposes to provide and improve our Service to you.
              </p>
            </section>

            {/* --- Section 3 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">3. Types of Data Collected</h3>
              
              <h4 className="text-lg font-bold text-gray-800 mt-4">Personal Data</h4>
              <p className="text-gray-600 leading-relaxed">
                While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you (“Personal Data”). Personally, identifiable information may include, but is not limited to:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Address, State, Province, ZIP/Postal code, City</li>
                <li>Cookies and Usage Data</li>
              </ul>

              <h4 className="text-lg font-bold text-gray-800 mt-6">Usage Data</h4>
              <p className="text-gray-600 leading-relaxed">
                We may also collect information that your browser sends whenever you visit our Service or when you access the Service by or through a mobile device (“Usage Data”).
              </p>
              <p className="text-gray-600 leading-relaxed">
                This Usage Data may include information such as your computer’s Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
              </p>
              <p className="text-gray-600 leading-relaxed">
                When you access the Service by or through a mobile device, this Usage Data may include information such as the type of mobile device you use, your mobile device unique ID, the IP address of your mobile device, your mobile operating system, the type of mobile Internet browser you use, unique device identifiers and other diagnostic data.
              </p>

              <h4 className="text-lg font-bold text-gray-800 mt-6">Tracking & Cookies Data</h4>
              <p className="text-gray-600 leading-relaxed">
                We use cookies and similar tracking technologies to track the activity on our Service and hold certain information.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Cookies are files with a small amount of data which may include an anonymous unique identifier. Cookies are sent to your browser from a website and stored on your device. Tracking technologies also used are beacons, tags, and scripts to collect and track information and to improve and analyze our Service.
              </p>
              <p className="text-gray-600 leading-relaxed">
                You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
              </p>
              <p className="text-gray-600 leading-relaxed">Examples of Cookies we use:</p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li><strong>Session Cookies:</strong> We use Session Cookies to operate our Service.</li>
                <li><strong>Preference Cookies:</strong> We use Preference Cookies to remember your preferences and various settings.</li>
                <li><strong>Security Cookies:</strong> We use Security Cookies for security purposes.</li>
              </ul>
            </section>

            {/* --- Section 4 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">4. Use of Data</h3>
              <p className="text-gray-600 leading-relaxed">
                Spine Jadex Healthcare uses the collected data for various purposes:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>To provide and maintain the Service</li>
                <li>To notify you about changes to our Service</li>
                <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
                <li>To provide customer care and support</li>
                <li>To provide analysis or valuable information so that we can improve the Service</li>
                <li>To monitor the usage of the Service</li>
                <li>To detect, prevent and address technical issues</li>
              </ul>
            </section>

            {/* --- Section 5 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">5. Transfer of Data</h3>
              <p className="text-gray-600 leading-relaxed">
                Your information, including Personal Data, may be transferred to — and maintained on — computers located outside of your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from your jurisdiction.
              </p>
              <p className="text-gray-600 leading-relaxed">
                If you are located outside India and choose to provide information to us, please note that we transfer the data, including Personal Data, to India and process it there.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Your consent to this Privacy Policy followed by your submission of such information represents your agreement to that transfer.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Spine Jadex Healthcare will take all steps reasonably necessary to ensure that your data is treated securely and in accordance with this Privacy Policy and no transfer of your Personal Data will take place to an organization or a country unless there are adequate controls in place including the security of your data and other personal information.
              </p>
            </section>

            {/* --- Section 6 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">6. Disclosure of Data</h3>
              <h4 className="text-lg font-bold text-gray-800">Legal Requirements</h4>
              <p className="text-gray-600 leading-relaxed">
                Spine Jadex Healthcare may disclose your Personal Data in the good faith belief that such action is necessary to:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>To comply with a legal obligation</li>
                <li>To protect and defend the rights or property of Spine Jadex Healthcare</li>
                <li>To prevent or investigate possible wrongdoing in connection with the Service</li>
                <li>To protect the personal safety of users of the Service or the public</li>
                <li>To protect against legal liability</li>
              </ul>
            </section>

            {/* --- Section 7 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">7. Security of Data</h3>
              <p className="text-gray-600 leading-relaxed">
                The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
              </p>
            </section>

            {/* --- Section 8 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">8. Service Providers</h3>
              <p className="text-gray-600 leading-relaxed">
                We may employ third party companies and individuals to facilitate our Service (“Service Providers”), to provide the Service on our behalf, to perform Service-related services or to assist us in analyzing how our Service is used.
              </p>
              <p className="text-gray-600 leading-relaxed">
                These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
              </p>
            </section>

            {/* --- Section 9 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">9. Links to Other Sites</h3>
              <p className="text-gray-600 leading-relaxed">
                Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party’s site. We strongly advise you to review the Privacy Policy of every site you visit.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
              </p>
            </section>

            {/* --- Section 10 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">10. Children's Privacy</h3>
              <p className="text-gray-600 leading-relaxed">
                Our Service does not address anyone under the age of 18 (“Children”).
              </p>
              <p className="text-gray-600 leading-relaxed">
                We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your Children has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers.
              </p>
            </section>

            {/* --- Section 11 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">11. Changes to This Privacy Policy</h3>
              <p className="text-gray-600 leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We will let you know via email and/or a prominent notice on our Service, prior to the change becoming effective and update the “effective date” at the top of this Privacy Policy.
              </p>
              <p className="text-gray-600 leading-relaxed">
                You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </section>

            {/* --- Section 12 --- */}
            <section className="policy-section space-y-4 border-t border-gray-100 pt-6">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">12. Contact Us</h3>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <ul className="list-none text-gray-600 space-y-3">
                <li>
                  <strong className="text-gray-800">By Email:</strong>{" "}
                  <a href="mailto:spinejadex@gmail.com" className="text-[#C8AA6E] hover:underline">
                    spinejadex@gmail.com
                  </a>
                </li>
                <li>
                  <strong className="text-gray-800">By Website:</strong>{" "}
                  <a href="https://www.spinejadex.com" target="_blank" rel="noopener noreferrer" className="text-[#C8AA6E] hover:underline">
                    www.spinejadex.com
                  </a>
                </li>
                <li>
                  <strong className="text-gray-800">By Phone:</strong> +91 9818555792
                </li>
                <li>
                  <strong className="text-gray-800">By Mail (Address):</strong> 126, Baldev Park Parwana Rd, Baldev Park, Krishna Nagar, Delhi, 110051, India
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
