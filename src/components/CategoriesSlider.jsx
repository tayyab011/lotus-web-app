import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useNavigate } from "react-router-dom";

const CategoriesSlider = ({ loaderData }) => {
    const navigate = useNavigate();
    const [data, setData] = useState(loaderData);
/*   const category = loaderData.map((cat) => cat.category); */
/*   console.log("first",category)
  setData(category); */
 /*  const categories = [
    { name: "Action" },
    { name: "Puzzle" },
    { name: "Adventure" },
    { name: "Arcade" },
    { name: "Strategy" },
    { name: "Racing" },
    { name: "Shooting" },
  ];
 */
  return (
    <div className="py-10">
      <h2 className="md:text-3xl  text-2xl font-bold mb-6 text-center gradient-text">
        Explore Game Categories
      </h2>

      <Swiper
        spaceBetween={15}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
        loop={true}
        autoplay={{ delay: 1500 }}
        className="mySwiper"
      >
        {data.map((cat) => (
          <SwiperSlide key={cat.i}>
            <div
              onClick={() =>
                navigate(`/category/${cat.category.toLowerCase()}`)
              }
              className=" bg-red-800  rounded-xl p-5 
                         text-center cursor-pointer font-semibold border-0
                         hover:bg-red-900 hover:text-red-800 
                         transition duration-300 select-none"
            >
              {cat.category}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CategoriesSlider;
