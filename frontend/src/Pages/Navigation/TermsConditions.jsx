import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TermsConditionsPage = () => {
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
              Agreement & Rules
            </h4>
            <h1 className="sidebar-content text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-[0.95] tracking-tight mb-8">
              Terms & <br /> Conditions
            </h1>
            <p className="sidebar-content text-gray-500 leading-relaxed max-w-sm">
              Please review the terms of service and usage regulations for Spine Jadex Healthcare.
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
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">User Agreement</h2>
              <h3 className="text-3xl font-serif text-gray-900 border-b border-gray-200 pb-4">Terms and Service Conditions</h3>
            </div>

            {/* --- Section 1 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Welcome to Spine Jadex Healthcare!</h3>
              <p className="text-gray-600 leading-relaxed">
                These terms and conditions outline the rules and regulations for the use of Spine Jadex Healthcare’s Website, located at spinejadex.com.
              </p>
              <p className="text-gray-600 leading-relaxed">
                By accessing this website we assume you accept these terms and conditions. Do not continue to use Spine Jadex Healthcare if you do not agree to take all of the terms and conditions stated on this page.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements: “Client”, “You” and “Your” refers to you, the person log on this website and compliant to the Company’s terms and conditions. “The Company”, “Ourselves”, “We”, “Our” and “Us”, refers to our Company. “Party”, “Parties”, or “Us”, refers to both the Client and ourselves. All terms refer to the offer, acceptance and consideration of payment necessary to undertake the process of our assistance to the Client in the most appropriate manner for the express purpose of meeting the Client’s needs in respect of provision of the Company’s stated services, in accordance with and subject to, prevailing law of India. Any use of the above terminology or other words in the singular, plural, capitalization and/or he/she or they, are taken as interchangeable and therefore as referring to same.
              </p>
            </section>

            {/* --- Section 2 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Cookies</h3>
              <p className="text-gray-600 leading-relaxed">
                We employ the use of cookies. By accessing Spine Jadex Healthcare, you agreed to use cookies in agreement with the Spine Jadex Healthcare’s Privacy Policy.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Most interactive websites use cookies to let us retrieve the user’s details for each visit. Cookies are used by our website to enable the functionality of certain areas to make it easier for people visiting our website. Some of our affiliate/advertising partners may also use cookies.
              </p>
            </section>

            {/* --- Section 3 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">License</h3>
              <p className="text-gray-600 leading-relaxed">
                Unless otherwise stated, Spine Jadex Healthcare and/or its licensors own the intellectual property rights for all material on Spine Jadex Healthcare. All intellectual property rights are reserved. You may access this from Spine Jadex Healthcare for your own personal use subjected to restrictions set in these terms and conditions.
              </p>
              <p className="text-gray-600 leading-relaxed">You must not:</p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>Republish material from Spine Jadex Healthcare</li>
                <li>Sell, rent or sub-license material from Spine Jadex Healthcare</li>
                <li>Reproduce, duplicate or copy material from Spine Jadex Healthcare</li>
                <li>Redistribute content from Spine Jadex Healthcare</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                This Agreement shall begin on the date hereof.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. Spine Jadex Healthcare does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of Spine Jadex Healthcare, its agents and/or affiliates. Comments reflect the views and opinions of the person who post their views and opinions. To the extent permitted by applicable laws, Spine Jadex Healthcare shall not be liable for the Comments or for any liability, damages or expenses caused and/or suffered as a result of any use of and/or posting of and/or appearance of the Comments on this website.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Spine Jadex Healthcare reserves the right to monitor all Comments and to remove any Comments which can be considered inappropriate, offensive or causes breach of these Terms and Conditions.
              </p>
              <p className="text-gray-600 leading-relaxed">You warrant and represent that:</p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>You are entitled to post the Comments on our website and have all necessary licenses and consents to do so;</li>
                <li>The Comments do not invade any intellectual property right, including without limitation copyright, patent or trademark of any third party;</li>
                <li>The Comments do not contain any defamatory, libelous, offensive, indecent or otherwise unlawful material which is an invasion of privacy;</li>
                <li>The Comments will not be used to solicit or promote business or custom or present commercial activities or unlawful activity.</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                You hereby grant Spine Jadex Healthcare a non-exclusive license to use, reproduce, edit and authorize others to use, reproduce and edit any of your Comments in any and all forms, formats, or media.
              </p>
            </section>

            {/* --- Section 4 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Hyperlinking to Our Content</h3>
              <p className="text-gray-600 leading-relaxed">
                The following organizations may link to our Website without prior written approval:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>Government agencies</li>
                <li>Search engines</li>
                <li>News organizations</li>
                <li>Online directory distributors may link to our Website in the same manner as they hyperlink to the Websites of other listed businesses</li>
                <li>System wide Accredited Businesses except soliciting non-profit organizations, charity shopping malls, and charity fundraising groups which may not hyperlink to our Web site.</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                These organizations may link to our home page, to publications or to other Website information so long as the link: (a) is not in any way deceptive; (b) does not falsely imply sponsorship, endorsement or approval of the linking party and its products and/or services; and (c) fits within the context of the linking party’s site.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We may consider and approve other link requests from the following types of organizations:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>commonly-known consumer and/or business information sources</li>
                <li>dot.com community sites</li>
                <li>associations or other groups representing charities</li>
                <li>online directory distributors</li>
                <li>Internet portals</li>
                <li>Accounting, law and consulting firms</li>
                <li>Educational institutions and trade associations</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                We will approve link requests from these organizations if we decide that: (a) the link would not make us look unfavorably to ourselves or to our accredited businesses; (b) the organization does not have any negative records with us; (c) the benefit to us from the visibility of the hyperlink compensates the absence of Spine Jadex Healthcare; and (d) the link is in the context of general resource information.
              </p>
              <p className="text-gray-600 leading-relaxed">
                These organizations may link to our home page so long as the link: (a) is not in any way deceptive; (b) does not falsely imply sponsorship, endorsement or approval of the linking party and its products or services; and (c) fits within the context of the linking party’s site.
              </p>
              <p className="text-gray-600 leading-relaxed">
                If you are one of the organizations listed in paragraph 2 above and are interested in linking to our website, you must inform us by sending an e-mail to Spine Jadex Healthcare at spinejadex@gmail.com. Please include your name, your organization name, contact information as well as the URL of your site, a list of any URLs from which you intend to link to our Website, and a list of the URLs on our site to which you would like to link. Wait 2-3 weeks for a response.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Approved organizations may hyperlink to our Website as follows:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>By use of our corporate name; or</li>
                <li>By use of the uniform resource locator being linked to; or</li>
                <li>By use of any other description of our Website being linked to that makes sense within the context and format of content on the linking party’s site.</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                No use of Spine Jadex Healthcare’s logo or other artwork will be allowed for linking absent a trademark license agreement.
              </p>
            </section>

            {/* --- Section 5 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">iFrames</h3>
              <p className="text-gray-600 leading-relaxed">
                Without prior approval and written permission, you may not create frames around our Webpages that alter in any way the visual presentation or appearance of our Website.
              </p>
            </section>

            {/* --- Section 6 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Content Liability</h3>
              <p className="text-gray-600 leading-relaxed">
                We shall not be hold responsible for any content that appears on your Website. You agree to protect and defend us against all claims that is rising on your Website. No link(s) should appear on any Website that may be interpreted as libelous, obscene or criminal, or which infringes, otherwise violates, or advocates the infringement or other violation of, any third party rights.
              </p>
            </section>

            {/* --- Section 7 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Your Privacy</h3>
              <p className="text-gray-600 leading-relaxed">
                Please read the Privacy Policy.
              </p>
            </section>

            {/* --- Section 8 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Reservation of Rights</h3>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request. We also reserve the right to amend these terms and conditions and it’s linking policy at any time. By continuously linking to our Website, you agree to be bound to and follow these linking terms and conditions.
              </p>
            </section>

            {/* --- Section 9 --- */}
            <section className="policy-section space-y-4">
              <h3 className="text-2xl font-serif font-semibold text-gray-900">Removal of links from our website</h3>
              <p className="text-gray-600 leading-relaxed">
                If you find any link on our Website that is offensive for any reason, you are free to contact and inform us any moment. We will consider requests to remove links but we are not obligated to or so or to respond to you directly.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We do not ensure that the information on this website is correct, we do not warrant its completeness or accuracy; nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.
              </p>
            </section>

            {/* --- Section 10 --- */}
            <section className="policy-section space-y-4 border-t border-gray-100 pt-6">
              <h3 className="text-2xl font-serif font-semibold text-gray-955">Disclaimer</h3>
              <p className="text-gray-600 leading-relaxed">
                The massage chairs sold by Spine Jadex Healthcare are designed to promote general wellness, relaxation, and personal comfort. They are not medical devices and are not intended to diagnose, treat, cure, or prevent any disease or health condition.
              </p>

              <h4 className="text-lg font-bold text-gray-800 mt-4">A. Best Results and Performance</h4>
              <p className="text-gray-600 leading-relaxed">This chair is designed for effective performance within:</p>
              <ul className="list-decimal list-inside pl-4 text-gray-600 space-y-2">
                <li>Ideal Height: 5’4″ to 6’0″ for best massage accuracy</li>
                <li>Recommended Weight: Up to 80 kg for best fit</li>
                <li>Maximum Supported Weight: Up to 100 kg (only if height is between 5’6″ and 6’0″)</li>
              </ul>
              <p className="text-gray-600 leading-relaxed"><strong>Important Note:</strong> Using the chair beyond these limits may void your warranty due to unsupported use and strain internal parts of the chair like motors and frames.</p>

              <h4 className="text-lg font-bold text-gray-800 mt-6">B. Medical Advisory</h4>
              <p className="text-gray-600 leading-relaxed">Please consult a licensed physician prior to using the massage chair if you:</p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>Have any pre-existing medical condition (e.g., cardiac issues, a pacemaker, bone/joint disorders, recent surgeries, or spinal injuries)</li>
                <li>Are pregnant</li>
                <li>Have reduced mobility or neurological sensitivities</li>
              </ul>

              <h4 className="text-lg font-bold text-gray-800 mt-6">C. Warranty Clause</h4>
              <p className="text-gray-600 leading-relaxed">
                All massage chairs are covered under a standard limited warranty provided by Spine Jadex Healthcare, effective from the date of purchase.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Warranty claims are valid only if the chair has been used as per the guidelines in the user manual and any other disclaimed information on official website spinejadex.com and has not been tampered with or serviced by unauthorized personnel.
              </p>
              <p className="text-gray-600 leading-relaxed">The warranty does not cover:</p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>Damage due to misuse, accidents, power surges, or natural wear and tear</li>
                <li>Upholstery, exterior surfaces, or cosmetic damage</li>
                <li>Commercial use (unless specified under a separate commercial warranty agreement)</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                By purchasing and using this product, you acknowledge and agree to the above terms and accept full responsibility for your usage.
              </p>

              <h4 className="text-lg font-bold text-gray-800 mt-6">D. Genuine Product Assurance</h4>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>All Spine Jadex massage chairs must be purchased through spinejadex.com or authorized sales partners only.</li>
                <li>Products obtained from unauthorized channels will be considered ineligible for warranty claims or after-sales support.</li>
                <li>Spine Jadex Healthcare disclaims responsibility for any performance, safety, or durability issues arising from the purchase of counterfeit or unverified products.</li>
                <li>We reserve the right to deny service to any product not validated as an authentic Spine Jadex unit.</li>
              </ul>

              <h4 className="text-lg font-bold text-gray-800 mt-6">E. Authorized Service & Support Network</h4>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>Installation, servicing, and technical assistance are provided exclusively by Spine Jadex-authorized personnel.</li>
                <li>All technicians are trained and certified to maintain brand and safety standards.</li>
                <li>Servicing by third-party or unapproved agents will immediately void warranty coverage.</li>
                <li>For service bookings and raising tickets, customers may contact Email: spinejadex@gmail.com, or visit spinejadex.com.</li>
              </ul>

              <h4 className="text-lg font-bold text-gray-800 mt-6">F. Certifications and Compliance</h4>
              <p className="text-gray-600 leading-relaxed">
                Spine Jadex products are manufactured in compliance with recognized international standards. Certification adherence includes:
              </p>
              <ul className="list-disc list-inside pl-4 text-gray-600 space-y-2">
                <li>ISO 9001:2015 – Quality Management Systems</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                These certifications reinforce Spine Jadex’s commitment to delivering products that are safe, reliable, and aligned with global wellness standards.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditionsPage;
