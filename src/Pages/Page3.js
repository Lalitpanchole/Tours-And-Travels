import React from "react";

export default function Page3() {
  const testimonials = [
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
       {
      name: "Lalit Panchole",
      date: "January, 2023",
      initial: "L",
      title: "Great Service & Affordable",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },   {
      name: "Nikita Chouhan",
      date: "January, 2023",
      initial: "N",
      title: "Great Service & Affordable",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },   {
      name: "Shital Manshare",
      date: "January, 2023",
      initial: "S",
      title: "Great Service & Affordable",
      text: "The best part is they offer the most affordable rates with excellent service. Would definitely book again with E Sikkim Tourism.",
      img: "https://www.esikkimtourism.in/wp-content/themes/lehladdak/images/test-monial-icoen.png",
    },
  ];

  return (
    <>
     
    <div className="px-4 md:px-0 py-8 mt-10">
      {/* Banner */}
     
      <img
        className="h-[300px] md:h-[500px] w-full mb-8"
        src="https://www.esikkimtourism.in/wp-content/uploads/2019/06/gangtok-lachen-lachung-darjeeling-tour-bnnnr.jpg"
        alt="Banner"
      />
  
      {/* Heading */}
  
      <h1 className="font-bold text-2xl md:text-3xl mb-6 text-center">
        Customer Reviews
      </h1>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:px-20">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="border-2 p-5 rounded-xl shadow-sm bg-white hover:shadow-lg transition"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Side: Review */}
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
  
  

        ))}
      </div>
    </div>
    </>
  );
}
