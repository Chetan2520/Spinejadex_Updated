import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    id: 1,
    category: "Origins",
    date: "Oct 24, 2023",
    title: "Origins of Excellence: A 20-Year Odyssey",
    image: "/hero.jpg",
    description:
      "Discover the journey of Spine Jadex, merging technology with wellbeing to create the ultimate relaxation experience.",
  },
  {
    id: 2,
    category: "Lifestyle",
    date: "Nov 15, 2023",
    title: "Change Your Life: The Luxury of Wellness",
    image: "/changelife-mobile.jpg",
    description:
      "How integrating premium massage therapy into your daily routine can transform your health and lifestyle.",
  },
  {
    id: 3,
    category: "Product",
    date: "Dec 01, 2023",
    title: "The Supreme Hybrid: Engineering Perfection",
    image: "/Products/VS901/whitegold.jpg",
    description:
      "An in-depth look at the VS 901 Supreme Hybrid, featuring dual-core mechanisms and jade stone heating.",
  },
];

// --- Creative Cutout Card Component ---
const BlogCard = ({ post, index }) => {
  // Logic: Har card ka shape alag hoga based on Index (Even vs Odd)
  // Even: Top-Right Corner Cut
  // Odd: Bottom-Left Corner Cut
  const isEven = index % 2 === 0;

  // CSS Clip Paths
  const clipPathValue = isEven
    ? "polygon(0 0, 85% 0, 100% 15%, 100% 100%, 0 100%)" // Top-Right Cut
    : "polygon(0 0, 100% 0, 100% 100%, 15% 100%, 0 85%)"; // Bottom-Left Cut

  return (
    <div className="blog-card group flex flex-col bg-transparent w-full">
      {/* --- The Image Container with Cutout --- */}
      <a
        href="#"
        className="relative w-full h-[320px] md:h-[420px] mb-8 block perspective-1000"
      >
        {/* 1. Backing Layer (Shadow Card) */}
        {/* Ye piche black color ka card hai jo thoda offset rahega */}
        <div
          className="absolute inset-0 bg-gray-900 transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:translate-y-2"
          style={{
            clipPath: clipPathValue,
            transform: "translate(10px, 10px)", // Initial Offset
            zIndex: 0,
          }}
        ></div>

        {/* 2. Main Image Layer */}
        <div
          className="relative w-full h-full bg-gray-200 overflow-hidden z-10 transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1"
          style={{ clipPath: clipPathValue }}
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Optional: Subtle Inner Border effect via overlay */}
          <div className="absolute inset-0 border-[1px] border-white/20 pointer-events-none mix-blend-overlay"></div>
        </div>

        {/* Decorative Icon on Cutout Corner */}
        <div
          className={`absolute lg:w-8 lg:h-8 w-6 h-6 bg-white z-20 flex items-center justify-center
                    ${isEven ? "top-0 right-0" : "bottom-0 left-0"}`}
        >
          <span className="text-black font-bold text-lg">+</span>
        </div>
      </a>

      {/* --- Text Content --- */}
      <div className="flex flex-col items-start px-2">
        <div className="flex items-center gap-3 text-xs font-bold tracking-[0.15em] uppercase text-gray-500 mb-3">
          <span className="text-gray-900 px-2 py-1 bg-gray-100">
            {post.category}
          </span>
          <span className="text-gray-400">/</span>
          <span>{post.date}</span>
        </div>

        <a
          href="#"
          className="block group-hover:text-gray-600 transition-colors duration-300"
        >
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 leading-none mb-4 tracking-tight">
            {post.title}
          </h2>
        </a>

        <p className="text-gray-500 text-sm leading-7 mb-6 line-clamp-2 w-[90%]">
          {post.description}
        </p>

        <div className="h-[1px] w-full bg-gray-200 group-hover:bg-gray-900 transition-colors duration-500 origin-left"></div>
      </div>
    </div>
  );
};

const BlogPage = () => {
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const el = gridRef.current;
    let ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      );

      // Stagger Animation for Cards
      gsap.fromTo(
        el.querySelectorAll(".blog-card"),
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full min-h-screen bg-white pt-24 pb-20 px-4 sm:px-8 lg:px-20 font-sans">
      {/* Header */}
      <div ref={headerRef} className="max-w-4xl mb-24">
        <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-6 flex items-center gap-4">
          <span className="w-10 h-[2px] bg-black"></span>
          Our Journal
        </h4>
        <h1 className="text-6xl md:text-7xl font-black text-gray-900 tracking-tighter leading-[0.9]">
          STORIES{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200 font-serif italic font-light">
            from the
          </span>{" "}
          <br />
          ARCHIVE
        </h1>
      </div>

      {/* Grid */}
      <div ref={gridRef} className="max-w-7xl mx-auto">
        {/* Using a Masonry-style shift again for that editorial look */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-50 gap-y-32">
          {/* Column 1 */}
          <div className="flex flex-col gap-32">
            {blogPosts
              .filter((_, i) => i % 2 === 0)
              .map((post, index) => (
                <BlogCard key={post.id} post={post} index={index * 2} /> // Passing actual index for Even logic
              ))}
          </div>

          {/* Column 2 (Shifted Down) */}
          <div className="flex flex-col gap-32 mt-0 lg:mt-40">
            {blogPosts
              .filter((_, i) => i % 2 !== 0)
              .map((post, index) => (
                <BlogCard key={post.id} post={post} index={index * 2 + 1} /> // Passing actual index for Odd logic
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
