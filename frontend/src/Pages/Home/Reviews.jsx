import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ReviewCard = ({ name, avatar, time, rating, review, initial }) => (
  <div className="bg-gray-50 rounded-2xl p-6 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-lg">
            {initial}
          </div>
        )}
        <div>
          <h4 className="font-semibold text-gray-900">{name}</h4>
          {/* <p className="text-sm text-gray-500">{time}</p> */}
        </div>
      </div>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
        alt="Google"
        className="w-6 h-6"
      />
    </div>

    <div className="flex items-center gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
      <svg className="w-4 h-4 ml-1 fill-blue-500" viewBox="0 0 20 20">
        <path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
      </svg>
    </div>

    <p className="text-gray-700">{review}</p>
  </div>
);

export default function ReviewRating() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const containerRef = useRef(null);

  const reviews = [
    {
      name: "Chetan Manker",
      avatar:
        "/chetan.png",
      initial: "S",
      time: "4 days ago",
      rating: 5,
      review: "Very comfortable and relaxing massage chair of spinejadex. The massage feels smooth and helps reduce stress and body fatigue. Premium quality and great overall experience.",
    },
    {
      name: "Rishabh Kumar",
      avatar:
        "/avatar.png",
      initial: "V",
      time: "3 years ago",
      rating: 5,
      review: "The chair was awesome. We had a lovely time there. We tested out many different types of machines to match our application. We found the right massage chair and hand held massage gun. Will definitely visit again.",
    },
    {
      name: "Sourabh Sharma",
      avatar: null,
      initial: "S",
      time: "3 years ago",
      rating: 5,
      review: "Awasome experience in this company. I bought a massage chair for my mother . chair was awasome.",
    },
    {
      name: "Shyam Babu",
      avatar:
        "",
      initial: "S",
      time: "3 years ago",
      rating: 5,
      review: "Excellent massage chair ,I recommend to all .",
    },
    {
      name: "Vidhi Gupta",
      avatar:
        "/avatar.png",
      initial: "P",
      time: "3 years ago",
      rating: 5,
      review: "Very nice massage chair and all products are best quality",
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - cardsPerView);

  const scrollToIndex = (index) => {
    const container = containerRef.current;
    if (container) {
      const cardWidth = container.scrollWidth / reviews.length;
      container.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    const newIndex = Math.max(0, currentIndex - 1);
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = Math.min(maxIndex, currentIndex + 1);
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
        REVIEW & RATING
      </h2>

      <div className="text-center mb-12">
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          4.9/5 (63 Reviews)
        </h3>

        <div className="flex justify-center items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 sm:w-8 sm:h-8 fill-yellow-400"
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>

        <p className="text-gray-600 mb-4">
          Based on <span className="font-semibold">63 reviews</span>
        </p>

        <img
          src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
          alt="Google"
          className="mx-auto h-8"
        />
      </div>

      <div className="relative px-2 sm:px-12">
        <button
          onClick={handlePrev}
          className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
        </button>

        <div ref={containerRef} className="overflow-hidden">
          <div
            className="flex gap-4 sm:gap-6 transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
            }}
          >
            {reviews.map((review, index) => (
              <ReviewCard key={index} {...review} />
            ))}
          </div>
        </div>

        <button
          onClick={handleNext}
          className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={currentIndex >= maxIndex}
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {[...Array(maxIndex + 1)].map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              scrollToIndex(index);
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              currentIndex === index ? "bg-gray-800 w-6" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
