import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
export default function Card4() {
     const navigate = useNavigate(); 
  const data = [
    {
      img: "https://www.esikkimtourism.in/wp-content/uploads/2018/09/why1.png",
      title: "Best Travel Experts",
      desc: "Our travel experts have core and intense knowledge about Sikkim sector with over 10 years of experience that will help you choose the best possible itinerary as per your requirements."
    },
    {
      img: "https://www.esikkimtourism.in/wp-content/uploads/2018/09/why2.png",
      title: "24 X 7 On-Trip Assistance",
      desc: "Our travel experts are just one call away during your tour to help you with any kind of immediate assistance so that your tour is more enjoyable and hassle-free."
    },
    {
      img: "https://www.esikkimtourism.in/wp-content/uploads/2018/09/why3.png",
      title: "Best Rate Guarantee",
      desc: "eSikkim Tourism ensures best rates since we have our own hotels, vehicles, and drivers. No third-party involvement, ensuring personalized service and best rates."
    }
  ];

  return (
    <div className="w-full px-4 md:px-10 py-10 bg-white shadow-lg border-2">
      {/* Heading */}
      <div className=" mb-8">
        <h1 className="font-bold text-3xl">Why Choose Us?</h1>
        <p className="font-semibold text-lg text-[#303338]">
          What makes us different from other tour package companies.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 p-5  rounded-2xl hover:shadow-2xl transition"
          >
            <img src={item.img} alt={item.title} className="w-16 h-16" />
            <div>
              <h2 className="font-bold text-xl mb-2">{item.title}</h2>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    


    <div onClick={() => navigate("/page2")} className="w-full flex  mt-10">
      <button className="flex items-center justify-between bg-[#ea2330] px-4 md:px-6 py-2 rounded-[7px] w-full max-w-xs md:max-w-md shadow-lg hover:bg-red-600 transition">
        <span className="font-bold text-white text-sm md:text-base">
          Let’s Plan your Sikkim Trip
        </span>
        <FaArrowRightLong className="text-white text-lg md:text-xl ml-2" />
      </button>
    </div>
      </div>
    
  );
}
