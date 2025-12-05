import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Using seeds that generate nature/river/forest like images
const IMAGES = [
  "https://picsum.photos/seed/sundarban_river/1920/1080", // River view
  "https://picsum.photos/seed/forest_green/1920/1080",    // Greenery
  "https://picsum.photos/seed/village_road/1920/1080",    // Road
];

const TEXTS = [
  {
    title: "Namkhana to Bakkhali",
    subtitle: "Comfortable Toto Ride amidst Nature"
  },
  {
    title: "Mousuni Island Trip",
    subtitle: "Reach your destination safely and quickly"
  },
  {
    title: "Gateway to Sundarbans",
    subtitle: "Make your journey beautiful and memorable"
  }
];

export const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? IMAGES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
  };

  return (
    <div className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden bg-gray-900 shadow-xl">
      {/* Images */}
      {IMAGES.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />
          <img 
            src={img} 
            alt={`Slide ${index}`} 
            className="w-full h-full object-cover transform scale-105 transition-transform duration-[10000ms]" 
          />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl tracking-wide font-bengali">
          {TEXTS[currentIndex].title}
        </h1>
        <p className="text-xl md:text-3xl text-emerald-100 mb-10 drop-shadow-lg font-light">
          {TEXTS[currentIndex].subtitle}
        </p>
        
        {/* Updated Button to match user image request */}
        <a 
          href="#booking" 
          className="bg-[#009e60] hover:bg-[#008550] text-white text-xl font-bold py-3 px-12 rounded-full transition-transform transform hover:scale-105 shadow-lg border border-white/20"
        >
          Book Now
        </a>
      </div>

      {/* Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/20 z-30"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/20 z-30"
      >
        <ChevronRight size={32} />
      </button>
      
      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
        {IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-emerald-400 w-8' : 'bg-white/50 w-2 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};