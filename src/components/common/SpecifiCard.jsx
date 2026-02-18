import React from "react";
import flowerBullet from "../../assets/icons/image 5.png";

const SpecCard = ({ title, image, points }) => {
  return (
    <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 flex flex-col h-full hover:shadow-2xl transition-shadow duration-300">
      <div className="p-4 h-[280px]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-[1.5rem]"
        />
      </div>

      <div className="px-8 pb-10 flex flex-col flex-grow">
        <h3 className="text-[#374151] font-extrabold text-[13px] tracking-[0.2em] uppercase mb-6 min-h-[50px] flex items-start border-b border-gray-100 pb-2">
          {title}
        </h3>

        <ul className="space-y-5 text-left w-full">
          {points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-4">
              <img
                src={flowerBullet}
                alt="bullet"
                className="w-4 h-4 mt-1 flex-shrink-0"
              />
              <span className="text-gray-500 text-[14px] leading-[1.6] font-medium">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SpecCard;
