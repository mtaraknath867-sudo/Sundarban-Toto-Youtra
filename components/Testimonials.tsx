import React from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    name: "Amit Sen",
    location: "Kolkata",
    text: "Very good service. Driver was polite and at the station on time. No issues travelling to Bakkhali.",
    rating: 5
  },
  {
    name: "Priyanka Das",
    location: "Howrah",
    text: "We booked Toto from here for Mousuni Island. Vehicle was clean and fare was fair.",
    rating: 5
  },
  {
    name: "Rahul Banerjee",
    location: "Burdwan",
    text: "Online booking system is very easy. I recommend this for Sundarban travel.",
    rating: 4
  }
];

export const Testimonials: React.FC = () => {
  return (
    <div className="py-16 px-4 bg-emerald-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Passenger Reviews</h2>
          <p className="text-gray-600">Some of our thousands of happy passengers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-300"} />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};