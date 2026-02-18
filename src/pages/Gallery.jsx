import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import Container from "../components/common/Container";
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
import balcony from "../assets/images/Rectangle 75.png";
import jogging from "../assets/images/Rectangle 74.png";

const Gallery = () => {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);

  const images = [
    garden,
    kitchen,
    partylawn,
    court,
    bedroom,
    gym,
    cricket,
    pool,
    landScape,
    flat,
    balcony,
    jogging,
  ];

  useEffect(() => {
    const setupGallery = (ref, direction) => {
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        defaults: { ease: "power1.inOut" },
      });

      tl.to(ref.current, {
        xPercent: direction === "left" ? -45 : 45,
        rotateY: direction === "left" ? 10 : -10,
        rotateX: 1.5,
        duration: 16,
      }).to(
        ref.current,
        {
          rotateY: 0,
          rotateX: 0,
          duration: 2.5,
        },
        "+=1.5"
      );

      return tl;
    };

    const anim1 = setupGallery(row1Ref, "left");
    const anim2 = setupGallery(row2Ref, "right");
    const anim3 = setupGallery(row3Ref, "left");

    return () => {
      anim1.kill();
      anim2.kill();
      anim3.kill();
    };
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden perspective-1000">
      <style>{`
        .perspective-1000 { perspective: 1500px; }
        .gallery-container { transform-style: preserve-3d; }

        .card-wide-equal {
          width: 400px; 
          height: 260px;
          flex-shrink: 0;
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: 0 15px 35px -10px rgb(0 0 0 / 0.1);
          background: #fff;
        }

        .card-square-equal {
          width: 260px; 
          height: 260px;
          flex-shrink: 0;
          border-radius: 1.25rem;
          overflow: hidden;
          box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.08);
          background: #fff;
        }

        .img-fill {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease-in-out;
        }
      `}</style>

      <Container>
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-gray-800">
            A <span className="text-[#e11d48] font-serif italic">Glimpse</span>{" "}
            of Life at Mahindra Blossom
          </h2>

          <p className="uppercase tracking-[0.25em] text-[9px] md:text-xs font-bold text-gray-500 mb-8">
            VIEW IMAGES OF HOMES, AMENITIES, AND THE SURROUNDING ENVIRONMENT.
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-20 md:w-56 bg-gray-200" />

            <img src={rect71} alt="divider" className="w-12 md:w-16" />

            <div className="h-[1px] w-20 md:w-56 bg-gray-200" />
          </div>
        </div>
      </Container>

      <div className="space-y-12 gallery-container">
        <div className="flex justify-start">
          <div ref={row1Ref} className="flex gap-10 px-10">
            {images.map((img, i) => (
              <div
                key={`r1-${i}`}
                className="card-wide-equal group cursor-pointer border border-gray-50"
              >
                <img
                  src={img}
                  className="img-fill group-hover:scale-110"
                  alt="Gallery Row 1"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <div ref={row2Ref} className="flex gap-10 px-10">
            {images.map((img, i) => (
              <div
                key={`r2-${i}`}
                className="card-square-equal group cursor-pointer border border-gray-50"
              >
                <img
                  src={img}
                  className="img-fill group-hover:scale-110"
                  alt="Gallery Row 2"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-start">
          <div ref={row3Ref} className="flex gap-10 px-10">
            {images.map((img, i) => (
              <div
                key={`r3-${i}`}
                className="card-wide-equal group cursor-pointer border border-gray-50"
              >
                <img
                  src={img}
                  className="img-fill group-hover:scale-110"
                  alt="Gallery Row 3"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
