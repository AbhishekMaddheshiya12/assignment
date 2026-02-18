import React from "react";
import Button from "../common/Button";

const PricingCard = ({ item, delay, isVisible }) => {
  return (
    <div
      className={`relative bg-white rounded-3xl p-10 text-center shadow-2xl transition-all duration-700 transform ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
      style={{
        transitionDelay: `${delay}ms`,
        backgroundImage: `url('/assets/images/card-pattern.svg')`,
        backgroundSize: "cover",
      }}
    >
      {item.isSoldOut && (
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none p-4">
          <div className="border-[6px] border-[#e11d48] text-[#e11d48] font-black text-4xl px-4 py--2 uppercase -rotate-12 rounded-sm bg-white/90 shadow-2xl tracking-tighter">
            SOLD OUT
          </div>
        </div>
      )}

      <div className={`${item.isSoldOut ? "opacity-20 blur-[0.5px]" : "opacity-100"}`}>
        <h3 className="text-gray-900 text-2xl font-bold mb-3 tracking-wide">
          {item.type}
        </h3>

        <p className="text-gray-500 text-sm mb-4 font-medium">{item.size}</p>

        <div className="mb-10">
          <p className="text-[#e11d48] text-3xl font-bold italic">
            ₹{item.price}{" "}
            <span className="text-sm font-normal text-gray-400 not-italic ml-1">
              Onwards
            </span>
          </p>
        </div>

        <Button
          variant="secondary"
          className="w-full border-gray-200 text-gray-800 hover:border-[#e11d48] hover:text-[#e11d48]"
          disabled={item.isSoldOut}
        >
          Get Quote
        </Button>
      </div>
    </div>
  );
};

export default PricingCard;
