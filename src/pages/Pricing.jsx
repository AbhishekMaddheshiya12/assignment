import React from "react";
import Container from "../components/common/Container";
import PricingCard from "../components/common/PricingCards";
import { useScrollReveal } from "../hooks/useScrollReveal";

const pricingData = [
  {
    type: "2 BHK",
    size: "1200-1350 sq.ft.",
    price: "1.88cr",
    isSoldOut: true,
  },
  {
    type: "3 BHK",
    size: "1800-1850 sq.ft.",
    price: "2.18cr",
    isSoldOut: false,
  },
  {
    type: "4 BHK",
    size: "2200-2350 sq.ft.",
    price: "2.88cr",
    isSoldOut: false,
  },
];

const Pricing = () => {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section ref={ref} className="bg-[#e11d48] py-24 text-white overflow-hidden">
      <Container>
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">
            Unlock the Door to Affordable Luxury
          </h2>

          <p className="uppercase tracking-[0.25em] text-[10px] md:text-xs font-bold opacity-80">
            EXPLORE APARTMENT OPTIONS AND PRICING DETAILS TAILORED TO YOUR NEEDS
          </p>

          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-[1px] w-20 md:w-60 bg-white/20" />
            <img
              src="/assets/icons/flower-separator-white.svg"
              alt=""
              className="w-12 md:w-16"
            />
            <div className="h-[1px] w-20 md:w-60 bg-white/20" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingData.map((item, index) => (
            <PricingCard
              key={index}
              item={item}
              delay={index * 200}
              isVisible={isVisible}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Pricing;
