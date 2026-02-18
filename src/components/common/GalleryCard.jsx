import React from "react";

const GalleryCard = ({ image }) => {
  return (
    <div className="w-[320px] aspect-video flex-shrink-0 relative overflow-hidden rounded-[1.5rem] shadow-md group cursor-pointer border border-gray-100">
      <img
        src={image}
        alt="Mahindra Blossom Glimpse"
        className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300" />
    </div>
  );
};

export default GalleryCard;
