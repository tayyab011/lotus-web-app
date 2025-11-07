import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 

const Banner = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1, 
    slidesToScroll: 1,
    autoplay: true,
    speed: 200,
    autoplaySpeed: 2300,
    cssEase: "linear",
    arrows: false, 
  };

  const slides = [
    {
      img: "https://plus.unsplash.com/premium_photo-1698238184205-e7bd1202b576?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1632",
      title: "Explore Epic Adventures",
      subtitle: "Discover your next favorite game today!",
    },
    {
      img: "https://media.istockphoto.com/id/2236944118/photo/leadership-strategy-and-business-competition-with-a-chess-king-confrontation-for-success.jpg?s=1024x1024&w=is&k=20&c=8lZP61ASS61v_971jSzmwJfVXA7Aqj-kfJXQ7aISI0c=",
      title: "Play with Passion",
      subtitle: "Dive into the world of gaming excellence.",
    },
    {
      img: "https://images.unsplash.com/photo-1655802895804-60db735c791b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1031",
      title: "Support Indie Developers",
      subtitle: "Empower creativity and unique gameplay experiences.",
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto rounded-lg overflow-hidden py-5 cursor-pointer">
      <Slider {...settings}>
        {slides.map((slide, idx) => (
          <div key={idx} className="relative">
            <img
              src={slide.img}
              alt={`slide-${idx}`}
              className="w-full h-[400px] object-cover brightness-75"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
              <h2 className="text-3xl md:text-5xl font-bold mb-2 ">
                {slide.title}
              </h2>
              <p className="text-lg md:text-xl">{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;
