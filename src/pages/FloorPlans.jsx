import React from "react";
import Container from "../components/common/Container";
import FloorPlanCard from "../components/common/FloorPlanCard";
import { useScrollReveal } from "../hooks/useScrollReveal";
import rect71 from "../assets/icons/image 4 (3).png";

const floorPlanData = [
  { type: "MASTER PLAN", isSoldOut: false },
  { type: "2 BHK", isSoldOut: true },
  { type: "2 BHK (Large)", isSoldOut: true },
  { type: "3 BHK", isSoldOut: false },
  { type: "3.5 BHK", isSoldOut: false },
  { type: "4 BHK", isSoldOut: false },
];

const FloorPlans = () => {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section ref={ref} className="bg-[#e11d48] py-24 text-white overflow-hidden">
      <Container>
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-6xl font-serif mb-4">
            Thoughtfully Designed Floor Plans
          </h2>

          <p className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-bold opacity-90">
            SMART LAYOUTS THAT MAXIMIZE SPACE, LIGHT, AND EVERYDAY COMFORT.
          </p>

          <div className="flex items-center justify-center gap-4 mt-8">
            <img src={rect71} className="w-7xl" alt="divider" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8 max-w-6xl mx-auto">
          {floorPlanData.map((plan, idx) => (
            <FloorPlanCard
              key={idx}
              plan={plan}
              delay={idx * 150}
              isVisible={isVisible}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FloorPlans;
