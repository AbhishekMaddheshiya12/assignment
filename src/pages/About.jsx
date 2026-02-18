import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Container from "../components/common/Container";

import floralRect from "../assets/images/Rectangle 64.png";
import lifestyleRect from "../assets/images/Rectangle 63.png";
import balconyRect from "../assets/images/Rectangle 63.png";
import bulletFlower from "../assets/icons/image 5.png";
import divider from "../assets/icons/image 4 (3).png";
import background from "../assets/images/background.png";

gsap.registerPlugin(ScrollTrigger);

const AboutAndFeatures = () => {
  const mainRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".about-content > *", {
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 85%",
        },
        x: -100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
      });

      const imageTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".image-stack-container",
          start: "top 70%",
        },
      });

      imageTl
        .from(".back-image", {
          x: 150,
          opacity: 0,
          rotate: 0,
          duration: 1.5,
          ease: "expo.out",
        })
        .from(
          ".front-image",
          {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=1"
        );

      gsap.from(".feature-item", {
        scrollTrigger: {
          trigger: ".features-list",
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      });
    },
    { scope: mainRef }
  );

  return (
    <div
      ref={mainRef}
      className="overflow-hidden relative"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-white/85 z-0 pointer-events-none" />

      <section className="py-24 relative z-10">
        <Container className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="about-content">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-['Georgia'] leading-none">
              <span className="text-[#e11d48]">About </span>
              <span className="text-gray-700">Mahindra Blossom</span>
            </h2>

            <p className="uppercase tracking-[0.3em] text-[15px] font-bold text-gray-500 mb-10 text-center italic">
              PREMIUM APARTMENTS IN WHITEFIELD, BENGALURU
            </p>

            <img src={divider} />

            <div className="space-y-6 text-gray-700 leading-relaxed text-sm md:text-base text-justify">
              <p>
                Mahindra Blossom is a thoughtfully designed premium residential
                project...
              </p>
              <p>Strategically located near Hope Farm Junction...</p>
              <p className="italic font-serif text-gray-800 pt-4">
                Lifestyle upgrade backed by reliability.
              </p>
            </div>
          </div>

          <div className="relative image-stack-container flex justify-center items-center h-[450px] lg:h-[550px]">
            <div className="back-image absolute z-10 h-[350px] lg:h-[450px] rotate-[-12deg] -translate-x-12 -translate-y-10 opacity-40 bg-gray-200 overflow-hidden rounded-[2rem]">
              <img
                src={lifestyleRect}
                className="w-90 h-full object-cover grayscale-[30%]"
                alt="Lifestyle"
              />
            </div>

            <div className="front-image relative z-20 h-[400px] lg:h-[500px] bg-white overflow-hidden rounded-[2.5rem]">
              <img
                src={floralRect}
                className="w-90 h-full object-cover"
                alt="Main View"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 relative z-10">
        <Container className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="highlight-image relative h-[450px] lg:h-[550px] rounded-[3rem]">
            <img
              src={balconyRect}
              className="w-100 h-full object-cover rounded-[3rem]"
              alt="Balcony View"
            />
          </div>

          <div className="features-list space-y-10">
            <h3 className="text-[#e11d48] text-5xl md:text-6xl font-semibold mb-20">
              features{" "}
              <span className="font-serif text-black font-extrabold">
                & highlights
              </span>
              <img src={divider} alt="divider" />
            </h3>

            {[
              {
                title: "PRIME AND WELL CONNECTED LOCATION",
                desc: "Located at Hope Farm Junction, Whitefield...",
              },
              {
                title: "HOMES DESIGNED FOR SPACE, LIGHT & COMFORT",
                desc: "Choose from 2, 3 & 4 BHK premium apartments...",
              },
              {
                title: "75+ YEARS OF MAHINDRA TRUST",
                desc: "Developed by Mahindra Lifespaces, part of the Mahindra Group...",
              },
            ].map((item, i) => (
              <div key={i} className="feature-item flex gap-6">
                <div className="flex-shrink-0 mt-1">
                  <img src={bulletFlower} className="w-6 h-6" alt="flower" />
                </div>

                <div>
                  <h3 className="text-[11px] font-bold tracking-widest text-black uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutAndFeatures;
