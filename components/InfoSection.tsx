import React, { useState } from 'react';
import { ArrowRight, Hotel, BedDouble, Tent } from 'lucide-react';

export const InfoSection: React.FC = () => {
  return (
    <div className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Routes & Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">The most reliable way to reach your destination from Namkhana and comfortable stay.</p>
        </div>

        {/* Toto Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {/* Card 1: Bakkhali */}
          <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
              {/* Using a high quality beach image */}
              <img 
                src="https://picsum.photos/seed/bakkhali_sea_beach_new/800/600" 
                alt="Bakkhali Sea Beach" 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">POPULAR</span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-emerald-700 transition-colors">Namkhana to Bakkhali</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Drop from Namkhana Station directly to your Bakkhali Hotel. Enjoy the mangrove and rural environment of Sundarbans on the way.
              </p>
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                  <span>Distance</span>
                  <span className="font-semibold text-gray-900">25 km</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Time</span>
                  <span className="font-semibold text-gray-900">45-55 mins</span>
                </div>
              </div>
              <a href="#booking" className="mt-6 inline-flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-800 transition">
                Book Now <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Card 2: Mousuni */}
          <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
              <img 
                src="https://picsum.photos/seed/mousuni_camp/800/600" 
                alt="Mousuni" 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">ADVENTURE</span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-teal-700 transition-colors">Namkhana to Mousuni Island</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Fast service from station to Hatania-Doania river crossing point for Mousuni Island. Best place for camping.
              </p>
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                  <span>Distance</span>
                  <span className="font-semibold text-gray-900">15 km</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Time</span>
                  <span className="font-semibold text-gray-900">30-40 mins</span>
                </div>
              </div>
              <a href="#booking" className="mt-6 inline-flex items-center gap-2 text-teal-600 font-bold hover:text-teal-800 transition">
                Book Now <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Card 3: Sightseeing */}
          <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="h-64 overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
              <img 
                src="https://picsum.photos/seed/sundarban_forest/800/600" 
                alt="Sightseeing" 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">FAMILY TRIP</span>
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-700 transition-colors">Full Day Sightseeing</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Henry's Island, Fraserganj, Benfish, and Bakkhali Watch Tower - Reserve a Toto for the whole day and tour at your own pace.
              </p>
              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                  <span>Duration</span>
                  <span className="font-semibold text-gray-900">5-6 Hours</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Guide</span>
                  <span className="font-semibold text-gray-900">FREE</span>
                </div>
              </div>
              <a href="#booking" className="mt-6 inline-flex items-center gap-2 text-orange-600 font-bold hover:text-orange-800 transition">
                Book Now <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* New Hotel Booking Section - ALREADY ENGLISH */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl p-8 md:p-12 shadow-xl border border-emerald-100 relative overflow-hidden">
           <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-emerald-100 rounded-full opacity-50 blur-3xl"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-full md:w-1/2">
                <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-emerald-700 font-bold mb-6">
                  <Hotel size={20} />
                  <span>Special Offer</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Best Budget <span className="text-emerald-600">Hotel & Tent</span> Booking
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  We arrange low-cost hotels and tents for your stay in Bakkhali and Mousuni Island. We have special discounts for students, couples, and families.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-50 flex flex-col items-center text-center">
                    <BedDouble className="text-emerald-600 mb-2" size={32} />
                    <span className="font-bold text-gray-800">Bakkhali Hotel</span>
                    <span className="text-sm text-gray-500">Starts from ₹899/-</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-50 flex flex-col items-center text-center">
                    <Tent className="text-teal-600 mb-2" size={32} />
                    <span className="font-bold text-gray-800">Mousuni Tent</span>
                    <span className="text-sm text-gray-500">Starts from ₹999/-</span>
                  </div>
                </div>
                <a href="#booking" className="inline-block bg-emerald-600 text-white text-lg font-bold px-8 py-3 rounded-full hover:bg-emerald-700 transition shadow-lg hover:shadow-emerald-200">
                  Book Hotel Now
                </a>
              </div>
              <div className="w-full md:w-1/2">
                <img 
                  src="https://picsum.photos/seed/cozy_resort_room/800/600" 
                  alt="Hotel Room" 
                  className="rounded-2xl shadow-2xl w-full object-cover transform hover:scale-105 transition duration-500 border-4 border-white"
                />
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};