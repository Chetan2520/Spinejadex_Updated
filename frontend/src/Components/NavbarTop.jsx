import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Define links in an array to avoid repetition
  const navLinks = [
    { name: "FINANCE", href: "/finance" },
    { name: "SUPPORT", href: "/support" },
    { name: "RAISE A TICKET", href: "/ticket" },
    { name: "RETURN POLICY", href: "/return-policy" },
    { name: "WARRANTY", href: "/warranty" },
    { name: "DEALERSHIP", href: "/dealership" },
    { name: "LOGIN", href: "/login" },
  ];

  return (
    <nav className="bg-[#1a1b2e] text-white border-b border-gray-800 font-sans relative">
      <div className="px-6 py-2 flex justify-between items-center">
        {/* Left Side: Contact Info */}
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          <span className="text-gray-400">
            <span className="hidden sm:inline">TOLL FREE : </span>
            <span className="text-[#ffb75e]">9818555792</span>
          </span>
        </div>

        {/* Desktop Menu (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-6 text-[11px] font-bold tracking-wider">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#ffb75e] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button (Visible only on Mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-400 hover:text-white focus:outline-none"
        >
          {isOpen ? (
            // X Icon (Close)
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger Icon (Menu)
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1a1b2e] border-t border-gray-800 w-full absolute left-0 z-50 shadow-lg">
          <div className="flex flex-col px-6 py-4 space-y-4 text-[11px] font-bold tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#ffb75e] transition-colors block"
                onClick={() => setIsOpen(false)} // Close menu when a link is clicked
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
