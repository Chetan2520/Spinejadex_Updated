import React from "react";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-20 pb-10 font-sans border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Grid Content */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Identity */}
          <div className="space-y-6">
            <a href="/" className="inline-block text-2xl font-bold tracking-tighter uppercase">
              <img className="mb-2 h-16" src="/logo.png" alt="logo" />
            </a>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Redefining spinal wellness through innovative healthcare products.
              Quality and comfort for your better tomorrow.
            </p>
            <div className="text-zinc-400 text-xs leading-relaxed max-w-xs space-y-1">
              <span className="font-semibold block text-zinc-300">Address:</span>
              <p>126, Baldev Park Parwana Rd, Baldev Park, Krishna Nagar, Delhi, 110051, India</p>
            </div>
            <div className="flex gap-4">
              {/* <SocialIcon icon={<FaLinkedinIn />} link="#" /> */}
              <SocialIcon
                icon={<FaInstagram />}
                link="https://www.instagram.com/spinejadex"
              />
              <SocialIcon
                icon={<FaFacebookF />}
                link="https://www.facebook.com/share"
              />
              {/* <SocialIcon icon={<FaXTwitter />} link="#" /> */}
            </div>
          </div>

          {/* Products (New Column) */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6 text-zinc-100">
              Products
            </h3>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li>
                <a
                  href="/products/vs-901"
                  className="hover:text-white transition-colors"
                >
                  VS 901
                </a>
              </li>
              <li>
                <a
                  href="/products/vs-989"
                  className="hover:text-white transition-colors"
                >
                  VS 989
                </a>
              </li>
              <li>
                <a
                  href="/products/vs-987"
                  className="hover:text-white transition-colors"
                >
                  VS 987
                </a>
              </li>
              <li>
                <a
                  href="/products/vs-14"
                  className="hover:text-white transition-colors"
                >
                  VS 14
                </a>
              </li>
              <li>
                <a
                  href="/products/vs-372"
                  className="hover:text-white transition-colors"
                >
                  Vs 372
                </a>
              </li>
              <li>
                <a
                  href="/products/vs-710"
                  className="hover:text-white transition-colors"
                >
                  VS 710
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6 text-zinc-100">
              Company
            </h3>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/dealership"
                  className="hover:text-white transition-colors"
                >
                  Dealership
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6 text-zinc-100">
              Support
            </h3>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li>
                <a
                  href="/finance"
                  className="hover:text-white transition-colors"
                >
                  Finance
                </a>
              </li>
              <li>
                <a
                  href="/support"
                  className="hover:text-white transition-colors"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="/return-policy"
                  className="hover:text-white transition-colors"
                >
                  Return Policy
                </a>
              </li>
              <li>
                <a
                  href="/shipping-faq"
                  className="hover:text-white transition-colors"
                >
                  Shipping FAQ
                </a>
              </li>
              {/* <li>
                <a
                  href="/warranty"
                  className="hover:text-white transition-colors"
                >
                  Warranty
                </a>
              </li> */}
              <li>
                <a
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms and Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <p className="text-zinc-500 text-xs tracking-wide">
              © {new Date().getFullYear()} SPINE JADEX HEALTHCARE. ALL RIGHTS
              RESERVED.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[10px] text-zinc-600 uppercase tracking-[0.2em]">
              Designed and Developed by{" "}
              <a
                className="underline text-gray-300"
                href="https://digitalsuccesssolutions.in/"
              >
                Digital Success Solution.
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Modern Minimalist Social Icon Component
const SocialIcon = ({ icon, link }) => {
  return (
    <a
      href={link || "#"}
      target={link ? "_blank" : undefined}
      rel={link ? "noopener noreferrer" : undefined}
      className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 hover:border-white hover:text-white transition-all duration-500"
    >
      <span className="text-sm">{icon}</span>
    </a>
  );
};

export default Footer;
