import React, { useState } from 'react';
import { RouteOption, BookingData } from '../types';
import { Calendar, MapPin, Users, Phone, User, Clock, CheckCircle, Minus, Plus, MessageSquare } from 'lucide-react';

export const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingData>({
    name: '',
    phone: '',
    date: '',
    time: '',
    route: RouteOption.NAMKHANA_TO_BAKKHALI,
    passengers: 1,
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const adjustPassengers = (amount: number) => {
    setFormData(prev => {
      const newVal = prev.passengers + amount;
      if (newVal < 1) return { ...prev, passengers: 1 };
      // If it's a hotel booking, allow more people, for toto limit to 6 usually but soft limit is fine
      const isHotel = prev.route.includes('Hotel');
      if (!isHotel && newVal > 6) return { ...prev, passengers: 6 }; 
      if (isHotel && newVal > 20) return { ...prev, passengers: 20 };
      return { ...prev, passengers: newVal };
    });
  };

  const isHotelBooking = formData.route.includes('Hotel');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Confirmed WhatsApp Number: 7063749620
    const phoneNumber = "917063749620";
    
    const message = `*New Booking Request (${isHotelBooking ? '🏨 Hotel' : '🛺 Toto'})*

👤 *Name:* ${formData.name}
📞 *Phone:* ${formData.phone}
📍 *Service:* ${formData.route}
📅 *Date:* ${formData.date}
⏰ *Time:* ${formData.time}
👥 *${isHotelBooking ? 'Total Guests' : 'Total Passengers'}:* ${formData.passengers}
📝 *Notes:* ${formData.notes || 'None'}

_Sundarban Toto Yatra Website_`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Show success message UI
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div id="booking" className="py-20 px-4 bg-emerald-50 flex justify-center items-center min-h-[500px]">
        <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-emerald-100">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Your booking details have been generated on WhatsApp. Please <span className="font-bold text-emerald-700">SEND</span> the message on WhatsApp.
            <br/><br/>
            Our Number: <strong>+91 70637 49620</strong>
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-700 transition shadow-lg"
          >
            Book New Ride
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="booking" className="py-20 px-4 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold tracking-wider text-sm uppercase">Booking Page</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">Confirm Your Booking</h2>
          <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Toto Ride or Hotel Booking - Fill the form below. We will contact you shortly.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden md:flex border border-gray-100">
          {/* Decorative Side */}
          <div className="hidden md:flex md:w-2/5 bg-emerald-700 p-10 text-white flex-col justify-between relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
               </svg>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6">Our Features</h3>
              <ul className="space-y-6 text-emerald-50">
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-emerald-600 rounded-lg"><CheckCircle size={24} /></div>
                  <span className="text-lg">Affordable Hotels</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-emerald-600 rounded-lg"><CheckCircle size={24} /></div>
                  <span className="text-lg">Safe Toto Ride</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-emerald-600 rounded-lg"><CheckCircle size={24} /></div>
                  <span className="text-lg">24/7 Support</span>
                </li>
              </ul>
            </div>
            
            <div className="relative z-10 mt-10 p-6 bg-emerald-800/50 rounded-2xl backdrop-blur-sm border border-emerald-600/30">
              <p className="text-emerald-200 text-sm mb-1">Booking Helpline (WhatsApp)</p>
              <p className="text-2xl font-bold tracking-wider">+91 70637 49620</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-8 md:p-12 md:w-3/5">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <User size={18} className="text-emerald-600" /> Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Phone size={18} className="text-emerald-600" /> Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    placeholder="Enter mobile number"
                  />
                </div>

                {/* Service/Route Selection */}
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <MapPin size={18} className="text-emerald-600" /> Select Service
                  </label>
                  <div className="relative">
                    <select
                      name="route"
                      value={formData.route}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition appearance-none cursor-pointer font-medium text-gray-700"
                    >
                      <optgroup label="Toto Ride">
                        <option value={RouteOption.NAMKHANA_TO_BAKKHALI}>Namkhana Station to Bakkhali</option>
                        <option value={RouteOption.NAMKHANA_TO_MOUSUNI}>Namkhana Station to Mousuni Island</option>
                        <option value={RouteOption.SIGHTSEEING}>Full Day Sightseeing</option>
                      </optgroup>
                      <optgroup label="Hotel Booking">
                        <option value={RouteOption.HOTEL_BAKKHALI}>🏨 Bakkhali Hotel Booking (Low Budget)</option>
                        <option value={RouteOption.HOTEL_MOUSUNI}>⛺ Mousuni Tent/Hotel Booking (Low Budget)</option>
                      </optgroup>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Calendar size={18} className="text-emerald-600" /> Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition cursor-pointer"
                  />
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Clock size={18} className="text-emerald-600" /> Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition cursor-pointer"
                  />
                </div>

                {/* Passengers/People Count */}
                <div className="col-span-1 md:col-span-2 space-y-3">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Users size={18} className="text-emerald-600" /> 
                    {isHotelBooking ? 'How many people? (Total Guests)' : 'How many passengers / seats?'}
                  </label>
                  <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <button
                      type="button"
                      onClick={() => adjustPassengers(-1)}
                      className="w-10 h-10 rounded-full bg-white shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600 transition"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="text-xl font-bold text-gray-800 w-12 text-center">{formData.passengers}</span>
                    <button
                      type="button"
                      onClick={() => adjustPassengers(1)}
                      className="w-10 h-10 rounded-full bg-emerald-600 shadow-lg shadow-emerald-200 border border-emerald-500 flex items-center justify-center text-white hover:bg-emerald-700 transition"
                    >
                      <Plus size={18} />
                    </button>
                    <span className="ml-auto text-sm text-gray-500 font-medium">
                      {isHotelBooking 
                        ? 'Guests' 
                        : (formData.passengers === 6 ? '(Full Toto Booked)' : 'Passengers')
                      }
                    </span>
                  </div>
                </div>
                
                {/* Notes */}
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <MessageSquare size={18} className="text-emerald-600" /> Any special requests (Notes)
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition resize-none"
                    placeholder={isHotelBooking 
                      ? "e.g. AC Room needed, or sea facing..." 
                      : "e.g. Heavy luggage, or specific pickup point..."
                    }
                  />
                </div>

              </div>

              <button
                type="submit"
                className="w-full bg-[#009e60] hover:bg-[#008550] text-white text-lg font-bold py-4 rounded-xl shadow-lg hover:shadow-emerald-200 transition-all transform hover:-translate-y-1"
              >
                {isHotelBooking ? 'Send Hotel Booking Request' : 'Send Toto Booking Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};