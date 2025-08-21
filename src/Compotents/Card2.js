import React from 'react';
import { RiArrowDropRightLine } from "react-icons/ri";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

export default function Card2() {
  const data = [
    {
      img: "https://touresham.com/wp-content/uploads/2024/06/IMG20230222141107-scaled.jpg",
      title: 'East Sikkim'
    },
    {
      img: "http://www.nomadicweekends.com/wp-content/uploads/2019/02/North-Sikkim-Package-Tour.jpg",
      title: 'North Sikkim'
    },
    {
      img: "https://www.wtravelmagazine.com/wp-content/uploads/2020/09/30.113.5-Beautiful-statue-of-Lord-Buddha-at-Ravangla-Sikkim-image-by-Rudra-Narayan-Mitra.jpg",
      title: 'South Sikkim'
    },
    {
      img: "https://media.tripinvites.com/places/west-sikkim/tashiding-monastery/tashiding-monastery-featured.jpg",
      title: 'West Sikkim'
    },
    {
      img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/02/25/ce/40/modern-central-lodge.jpg?w=900&h=-1&s=1",
      title: 'Central Sikkim'
    },
    {
      img: "https://www.travelholicq.com/wp-content/uploads/2021/01/Places-To-Visit-In-East-Sikkim.jpg",
      title: 'Sikkim Highlights'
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
        <h1 className="font-bold text-3xl md:text-4xl">Travel Guides</h1>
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
              <div className="relative h-60 bg-slate-100 rounded-xl shadow-lg hover:scale-95 transition duration-300 ease-in-out overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-xl"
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

