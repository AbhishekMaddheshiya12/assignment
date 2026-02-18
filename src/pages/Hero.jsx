import React from "react";
import Navbar from "../components/layout/Navbar";
import Container from "../components/common/Container";
import reactange71 from "../assets/images/Rectangle 71.png";
import flower from "../assets/icons/image 5.png";
import bullet from "../assets/icons/image 4 (3).png";
import door from "../assets/images/Frame 1707335183.png";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#0a0a0a] overflow-hidden">
      <Navbar />

      <div className="absolute inset-0 z-0">
        <img
          src={reactange71}
          alt="Mahindra Blossom Night View"
          className="w-full h-full object-cover opacity-60"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      </div>

      <Container className="relative z-10 min-h-screen flex items-center pt-32 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 w-full items-center">
          
          {/* Left: Text Content */}
          <div className="flex flex-col text-white">
            <div className="mb-10">
              <h1 className="text-5xl lg:text-7xl font-light tracking-tight leading-tight">
                <span className="text-[#e11d48] font-medium">Mahindra</span>{" "}
                Blossom
              </h1>

              <p className="uppercase tracking-[0.4em] text-xs mt-3 font-semibold opacity-90">
                Home of Positive Energy
              </p>

              <div className="flex items-center gap-3 mt-5">
                <img src={bullet} alt="point" />
              </div>
            </div>

            <div className="space-y-8">
              <p className="text-xl font-light leading-relaxed">
                2, 3 & 4BHK premium homes in <br />
                <span className="font-bold border-b border-white/20">
                  Hopefarm Jn., Whitefield,
                </span>
              </p>

              <div className="relative inline-block">
                <div className="absolute inset-0 bg-white/10 -skew-x-12 transform" />
                <p className="relative px-10 py-4 text-3xl font-bold italic tracking-wide">
                  ₹1.88cr{" "}
                  <span className="text-sm font-normal not-italic opacity-70 ml-2">
                    Onwards
                  </span>
                </p>
              </div>

              <ul className="grid gap-4 pt-4">
                {[
                  "8 Acres | 1 Towers | 6 Wings | 733 Units",
                  "Make it yours at just 7.5% down payment",
                  "Abutting Hopefarm metro station",
                  "IGBC Gold rated green home",
                  "75+ Years of Mahindra Trust",
                ].map((text, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-4 text-sm md:text-base"
                  >
                    <img src={flower} alt="point" />
                    <span className="font-medium">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right/Bottom: Door Image — visible on all screens, below on mobile */}
          <div className="flex justify-center lg:justify-end lg:pr-4 mt-10 lg:mt-0">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[450px] aspect-[4/5] border-[12px] border-white/10 rounded-t-full overflow-hidden shadow-2xl">
              <img
                src={door}
                className="w-full h-full object-cover scale-105"
                alt="Lifestyle at Mahindra Blossom"
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:bg-white shadow-[0_0_30px_rgba(0,0,0,0.3)]">
                  <div className="w-0 h-0 border-t-[14px] border-t-transparent border-l-[24px] border-l-black border-b-[14px] border-b-transparent ml-2" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;