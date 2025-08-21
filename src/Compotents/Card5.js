import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
export default function Card5() {
     const navigate = useNavigate(); 
  const testimonials = [
    {
      name: "Bhakti Shetia",
      date: "July, 2019",
      initial: "B",
      title: "Sikkim and Gangtok",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },
    {
      name: "Ravi Kumar",
      date: "March, 2021",
      initial: "R",
      title: "Amazing Trip to North",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },
    {
      name: "Sneha Patel",
      date: "October, 2022",
      initial: "S",
      title: "Best Experience Ever",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },
    {
      name: "Arjun Mehta",
      date: "January, 2023",
      initial: "A",
      title: "Great Service & Affordable",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div onClick={() => navigate("/page3")} className="w-full px-4 md:px-10 py-12">
      {/* Heading */}
      <div className="px-5 mb-10">
        <h1 className="font-bold text-3xl md:text-5xl">
          Happy Customers & Stories
        </h1>
      </div>

      {/* Slider */}
      <Slider {...settings}>
        {testimonials.map((t, index) => (
          <div key={index} className="px-3">
            <div className="border-2 p-5 rounded-xl shadow-sm bg-white hover:shadow-lg transition h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Side: Review Content */}
                <div>
                  <img src={t.img} alt="quote" className="h-8 mb-3" />
                  <h2 className="font-bold text-xl mb-2">{t.title}</h2>
                  <p className="text-gray-600 text-sm">{t.text}</p>
                </div>

                {/* Right Side: User Info */}
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="h-20 w-20 rounded-full bg-[#7bdcb5] flex justify-center items-center mb-3">
                    <h1 className="font-bold text-2xl text-white">
                      {t.initial}
                    </h1>
                  </div>
                  <h3 className="font-semibold">{t.name}</h3>
                  <p className="text-gray-500 font-medium text-sm">{t.date}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

