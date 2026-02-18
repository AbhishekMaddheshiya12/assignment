import React from "react";
import pic from "../../assets/images/Frame 42.png";

const FloorPlanCard = ({ plan, delay, isVisible }) => {
  return (
    <div
      className={`relative bg-white rounded-[1.5rem] p-6 pt-10 shadow-xl transition-all duration-700 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white px-6 py-1.5 rounded-full shadow-md border border-gray-50">
        <span className="text-gray-500 font-bold text-[10px] uppercase tracking-widest whitespace-nowrap">
          {plan.type}
        </span>
      </div>

      <div className="relative aspect-[4/3] w-full mb-2 overflow-hidden rounded-xl group">
        <img
          src={pic}
          alt={plan.type}
          className={`w-full h-full object-contain transition-all duration-500 ${
            "blur-sm opacity-25"
          }`}
        />

        {plan.isSoldOut && (
          <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none p-3">
            <div className="border-[4px] border-[#e11d48] text-[#e11d48] font-black text-2xl px-3 py-1 uppercase -rotate-12 rounded-sm bg-white/95 shadow-lg tracking-tighter">
              SOLD OUT
            </div>
          </div>
        )}

        {!plan.isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-transparent border border-gray-400 text-gray-700 px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all duration-300">
              View Plan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FloorPlanCard;
