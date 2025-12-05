import React from 'react';
import { Hero } from './components/Hero';
import { BookingForm } from './components/BookingForm';
import { InfoSection } from './components/InfoSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { AIChat } from './components/AIChat';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl md:text-2xl font-bold text-emerald-700 flex items-center gap-2">
            <span>🛺</span> Sundarban Toto
          </div>
          <div className="hidden md:flex gap-6 text-gray-600 font-medium">
            <a href="#" className="hover:text-emerald-600 transition">Home</a>
            <a href="#booking" className="hover:text-emerald-600 transition">Booking</a>
            <a href="#" className="hover:text-emerald-600 transition">Gallery</a>
            <a href="#" className="hover:text-emerald-600 transition">Contact</a>
          </div>
          <a href="#booking" className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition shadow-sm">
            Book Now
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <InfoSection />
        <BookingForm />
        <Testimonials />
      </main>

      <Footer />
      <AIChat />
    </div>
  );
}

export default App;