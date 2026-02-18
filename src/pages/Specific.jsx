import React from "react";
import Container from "../components/common/Container";
import SpecCard from "../components/common/SpecifiCard";
import rect71 from "../assets/icons/image 4 (3).png";
import balcony from "../assets/images/Rectangle 75.png";
import bedroom from "../assets/images/Rectangle 68-1.png";
import kitchen from "../assets/images/Rectangle 69-1.png";
import flowerBullet from "../assets/icons/image 5.png";
import tap from "../assets/images/Rectangle 75.png";
import map from "../assets/images/Rectangle 864.png"

const specsData = [
  {
    title: "DOORS, WINDOWS & RAILINGS",
    image: balcony,
    points: [
      "uPVC windows. Balcony with SS and glass railing.",
      "Main door, Interior and Toilet doors - Engineered wooden door frame and flush door shutter.",
      "Balcony and utility - uPVC door.",
      "Smart door locks.",
    ],
  },
  {
    title: "WALLS",
    image: bedroom,
    points: [
      "Living, Dining, Bedrooms, Kitchen - Emulsion Paint for walls and oil bound distemper for ceiling.",
      "Exterior paint for external finish and enamel paint for MS grills and railings.",
    ],
  },
  {
    title: "CP & SANITARY FITTINGS",
    image: tap,
    points: ["Chromium Plated Fittings of reputed make."],
  },
  {
    title: "FLOOR FINISHES",
    image: kitchen,
    points: [
      "Large format Vitrified tiles in living & dining room, bedrooms and kitchen.",
      "Anti-skid ceramic tiles in bathrooms and utility.",
      "Balcony and utility - uPVC door.",
      "Smart door locks.",
    ],
  },
];

const ProjectDetails = () => {
  return (
    <div className="bg-[#fcfcfc] py-20 space-y-32">
      <section>
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4 text-gray-800">
              Smart <span className="font-serif">Specifications</span>
            </h2>
            <p className="uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold text-gray-500">
              WHERE QUALITY MEETS FUNCTIONALITY
            </p>
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="flex items-center justify-center gap-4 mt-8">
                <img src={rect71} className="w-7xl"></img>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specsData.map((spec, i) => (
              <SpecCard key={i} {...spec} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="text-left">
                <h2 className="text-4xl md:text-6xl font-light mb-4 text-gray-800 leading-tight">
                  A Perfect{" "}
                  <span className="text-[#e11d48] font-serif italic">
                    Location
                  </span>
                </h2>
                <p className="uppercase tracking-[0.25em] text-[10px] md:text-xs font-bold text-gray-400">
                  EVERYTHING YOU NEED, JUST MINUTES AWAY
                </p>
                <img src={rect71} />
              </div>
              <ul className="space-y-6">
                {[
                  "Abutting Hopefarm Channasandra Metro Station",
                  "Key terminals within 1.3km radius – Whitefield railway station and Hopefarm bus stop",
                  "Major IT parks within 2.5km radius – ITPL, new Google office",
                  "Social infrastructure within 3km – Schools, colleges, hospitals, etc.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4 group">
                    <img
                      src={flowerBullet}
                      className="w-6 h-6 mt-1 transition-transform group-hover:scale-125"
                      alt="bullet"
                    />
                    <span className="text-gray-600 font-medium text-lg leading-relaxed">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl ">
              <img
                src={map}
                alt="Location Map"
                className="w-full h-auto hover:scale-105 transition-transform duration-1000 ease-in-out"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetails;
