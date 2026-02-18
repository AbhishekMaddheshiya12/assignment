import React from "react";
import rect71 from "../assets/images/Rectangle 71.png";

const Footer = () => {
  return (
    <footer className="relative bg-[#e11d48] pt-64 pb-12 text-white mt-40">
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-full max-w-[1024px] px-8">
        <div className="relative rounded-[3rem] overflow-hidden group shadow-2xl h-[450px]">
          <img
            src={rect71}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            alt="Virtual Tour Preview"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/10">
            <div className="w-24 h-24 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center mb-8 cursor-pointer hover:bg-[#e11d48] hover:scale-110 transition-all border border-white/40 shadow-2xl">
              <svg
                viewBox="0 0 24 24"
                fill="white"
                className="w-10 h-10 ml-1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>

            <h3 className="text-4xl md:text-5xl font-serif text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              Take The Virtual Tour
            </h3>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-8 text-center pt-24">
        <div className="space-y-4 mb-16 border-b border-white/20 pb-12">
          <p className="text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase">
            PROJECT RERA No: PRM/KA/RERA/1251/446/PR/171225/008348
          </p>
          <p className="text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase">
            AGENT RERA No.: PRM/KA/RERA/1251/446/AG/240723/004988
          </p>
          <p className="italic text-[12px] md:text-[14px] opacity-90 pt-2 font-medium">
            Authorized channel partner of Mahindra Blossom by Mahindra Lifespaces
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-bold tracking-[0.15em] uppercase gap-6">
          <div className="flex items-center gap-6">
            <a
              href="/disclaimer"
              className="hover:text-gray-200 transition-colors"
            >
              Disclaimer
            </a>
            <span className="opacity-30">|</span>
            <a
              href="/privacy-policy"
              className="hover:text-gray-200 transition-colors"
            >
              Privacy Policy
            </a>
          </div>

          <p className="opacity-80">© 2025, Mahindra Blossom . ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
