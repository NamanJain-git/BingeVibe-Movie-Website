import React from "react";
import Carousel from 'react-bootstrap/Carousel';
import image from "../assets/name_logo_bg.png"

const Herocarousel = () => {
  return (

    <Carousel indicators={false} controls={true} interval={5000} pause="hover" wrap={true} touch={true} keyboard={true}>

      <Carousel.Item>
        <img
          className="d-block h-[500px] w-full"
          src={image}
          alt="first banner" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        <Carousel.Caption>
          <div className="text-left max-w-lg">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">First slide label</h2>
            <p className="mt-3 text-sm md:text-base text-gray-300">Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
            <button className="bg-gradient-to-r from-[#00AEEF] to-[#A046FF] mt-5 px-6 py-2.5 rounded-full text-sm md:text-base font-medium text-white hover:opacity-90 transition">Veiw Details</button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block h-[500px] w-full"
          src={image}
          alt="first banner" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        <Carousel.Caption>
          <div className="text-left max-w-lg">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">Second slide label</h2>
            <p className="mt-3 text-sm md:text-base text-gray-300">Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
            <button className="bg-gradient-to-r from-[#00AEEF] to-[#A046FF] mt-5 px-6 py-2.5 rounded-full text-sm md:text-base font-medium text-white hover:opacity-90 transition">Veiw Details</button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block h-[500px] w-full"
          src={image}
          alt="first banner" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        <Carousel.Caption>
          <div className="text-left max-w-lg">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">Third slide label</h2>
            <p className="mt-3 text-sm md:text-base text-gray-300">Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
            <button className="bg-gradient-to-r from-[#00AEEF] to-[#A046FF] mt-5 px-6 py-2.5 w-fit rounded-full text-sm md:text-base font-medium text-white hover:opacity-90 transition">Veiw Details</button>
          </div>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

  );
}

export default Herocarousel;