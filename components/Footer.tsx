import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Sundarban Toto Yatra</h2>
          <p className="text-sm leading-relaxed mb-4">
            Your trusted companion for safe and comfortable travel in Namkhana, Bakkhali, and Mousuni Island.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-emerald-500 transition"><Facebook size={20} /></a>
            <a href="#" className="hover:text-emerald-500 transition"><Instagram size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-emerald-500 transition">Home</a></li>
            <li><a href="#booking" className="hover:text-emerald-500 transition">Booking</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition">Route Map</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-emerald-500 shrink-0 mt-1" />
              <span>Namkhana Railway Station,<br />South 24 Parganas, West Bengal - 743357</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-emerald-500" />
              <span>+91 70637 49620</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-emerald-500" />
              <span>mtaraknath867@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Sundarban Toto Yatra. All rights reserved.
      </div>
    </footer>
  );
};