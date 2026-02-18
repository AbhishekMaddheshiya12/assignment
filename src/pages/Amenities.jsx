import React from "react";
import Container from "../components/common/Container";
import AmenityCard from "../components/common/AmenityCard";

import rect71 from "../assets/icons/image 4 (3).png";
import garden from "../assets/images/Rectangle 64.png";
import kitchen from "../assets/images/Rectangle 69-1.png";
import partylawn from "../assets/images/Property 1=garden.png";
import court from "../assets/images/Frame 39.png";
import bedroom from "../assets/images/Rectangle 65.png";
import gym from "../assets/images/image 16.png";
import cricket from "../assets/images/Rectangle 70-1.png";
import pool from "../assets/images/Rectangle 71-5.png";
import landScape from "../assets/images/image 15.png";
import flat from "../assets/images/Rectangle 73.png";
import balcony from "../assets/images/Rectangle 63.png";
import jogging from "../assets/images/Rectangle 74.png";

const amenitiesData = [
  { title: "Aromatic Garden",        image: garden,     gridClass: "col-span-2 md:col-span-2 lg:col-span-4 lg:row-span-2" },
  { title: "Spacious Kitchen",       image: kitchen,    gridClass: "col-span-1 md:col-span-1 lg:col-span-3 lg:row-span-1" },
  { title: "Party Lawn",             image: partylawn,  gridClass: "col-span-1 md:col-span-1 lg:col-span-5 lg:row-span-1" },
  { title: "Multipurpose Court",     image: court,      gridClass: "col-span-1 md:col-span-1 lg:col-span-5 lg:row-span-1" },
  { title: "Modern Bedroom",         image: bedroom,    gridClass: "col-span-1 md:col-span-1 lg:col-span-3 lg:row-span-1" },
  { title: "Gym",                    image: gym,        gridClass: "col-span-1 md:col-span-1 lg:col-span-4" },
  { title: "Cricket Nets",           image: cricket,    gridClass: "col-span-1 md:col-span-1 lg:col-span-4" },
  { title: "1/2 Olympic size pool",  image: pool,       gridClass: "col-span-2 md:col-span-2 lg:col-span-4" },
  { title: "Landscaped Gardens",     image: landScape,  gridClass: "col-span-1 md:col-span-1 lg:col-span-3" },
  { title: "Ventilated Flats",       image: flat,       gridClass: "col-span-1 md:col-span-1 lg:col-span-3" },
  { title: "Large Balcony",          image: balcony,    gridClass: "col-span-1 md:col-span-1 lg:col-span-3" },
  { title: "Jogging Track",          image: jogging,    gridClass: "col-span-1 md:col-span-1 lg:col-span-3" },
];

const Amenities = () => {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-gray-800">
            <span className="text-[#e11d48]">Amenities</span> for Every Age, Every Mood
          </h2>

          <p className="uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold text-gray-500 mb-8">
            PREMIUM AMENITIES THAT TRANSFORM YOUR HOME INTO A PRIVATE RETREAT.
          </p>

          <div className="flex items-center justify-center gap-4">
            <img src={rect71} alt="divider" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-5 auto-rows-[180px] md:auto-rows-[220px] lg:auto-rows-[250px]">
          {amenitiesData.map((item, idx) => (
            <AmenityCard
              key={idx}
              title={item.title}
              image={item.image}
              className={item.gridClass}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Amenities;