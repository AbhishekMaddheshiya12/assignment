import React from "react";

const AmenityCard = ({ title, image, className = "" }) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[2.5rem] group cursor-pointer shadow-md ${className}`}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

      <div className="absolute bottom-6 left-0 w-full text-center px-4">
        <span className="text-white font-bold text-xs md:text-sm tracking-widest uppercase pointer-events-none">
          {title}
        </span>
      </div>
    </div>
  );
};

export default AmenityCard;
