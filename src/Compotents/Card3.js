import React from 'react';
import { RiArrowDropRightLine } from "react-icons/ri";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

export default function Card3() {
  const data = [
    {
      img: "https://tse2.mm.bing.net/th/id/OIP.L_iG2v9oT8ILeeccd6r6xgHaE8?pid=Api&P=0&h=180",
      title: 'Trekking'
    },
    {
      img: "https://assets.traveltriangle.com/blog/wp-content/uploads/2017/11/A-view-of-Dubdi-Monastery-in-Sikkim-ss28112016.jpg",
      title: 'Monasteries Sikkim'
    },
    {
      img: "https://www.tourmyindia.com/blog/wp-content/uploads/2015/06/North-Sikkim.jpg",
      title: 'Adventure Tourism Sikkim'
    },
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.TNyQ628Kqv7-tq2cy6djvwHaE8?pid=Api&P=0&h=180",
      title: 'Wildlife In Sikkim'
    },
    {
      img: "https://tse4.mm.bing.net/th/id/OIP.j7kDSA7hVHhQNIAzreV9mgHaCq?pid=Api&P=0&h=180",
      title: 'Buddhist Circuit'
    },
    {
      img: "https://tse1.mm.bing.net/th/id/OIP.L9pipbPqHYxZxxsAFSpO8gHaEK?pid=Api&P=0&h=180",
      title: 'Fair and Festivals'
    }
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // tablets
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 640, // mobile
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  return (
    <div className="w-full py-12">
      {/* Header */}
      <div className="justify-between px-5 py-4 items-center hidden md:flex">
        <h1 className="font-bold text-3xl md:text-4xl">Popular Places To Visit in Sikkim</h1>
        <div className="flex items-center cursor-pointer">
          <h1 className="font-bold text-blue-700">View All Packages</h1>
          <RiArrowDropRightLine className="text-blue-700 text-4xl" />
        </div>
      </div>

      {/* Slider container */}
      <div className="px-5">
        <Slider {...settings}>
          {data.map((item, index) => (
            <div
              key={index}
              className="p-2"
            >
              <div className="relative h-72 w bg-slate-100 rounded-xl shadow-lg hover:scale-95 transition duration-300 ease-in-out overflow-hidden ">
                <img
                  src={item.img}
                  alt={item.title}
                  className=" h-72 object-cover rounded-xl"
                />
                {/* Overlay with title */}
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center rounded-xl">
                  <p className="text-white text-lg font-semibold text-center">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}