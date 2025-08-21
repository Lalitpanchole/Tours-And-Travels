import { useState } from "react";
import { RiArrowDropRightLine } from "react-icons/ri";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

// Sidebar Component 
const Sidebar = ({ title, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
      <div className="bg-white w-80 h-full shadow-lg p-4 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">{title}</h2>
          <button onClick={onClose} className="text-red-500 font-bold">X</button>
        </div>

        {/* Enquiry Form */}
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full border border-gray-300 px-3 py-2 rounded-lg" />
          <input type="email" placeholder="Email" className="w-full border border-gray-300 px-3 py-2 rounded-lg" />
          <textarea placeholder="Your message..." className="w-full border border-gray-300 px-3 py-2 rounded-lg" />
          <button type="submit" className="w-full bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

// Main Card Component 
export default function Card() {
  const [isSendEnquiry, setSendEnquiry] = useState(false);
  const navigate = useNavigate();   // ✅ Yahan use karo

  const data = [
    { img: "https://tse3.mm.bing.net/th/id/OIP.Su5u7UYVPn2GiKOcv7Bf9QHaFL?pid=Api&P=0&h=180", title: "Gangtok Package", price: "Rs. 11000", button: "Send Enquiry" },
    { img: "https://tse1.mm.bing.net/th/id/OIP.bXuhM8jbNyH49y86H5dsoQHaEu?pid=Api&P=0&h=180", title: "Namchi/Pelling Package", price: "Rs. 9000", button: "Send Enquiry" },
    { img: "https://tse2.mm.bing.net/th/id/OIP.17R0MSqi4joGovgrqN45ugHaDt?pid=Api&P=0&h=180", title: "Lachen/Lachung Package", price: "Rs. 5600", button: "Send Enquiry" },
    { img: "https://tse1.mm.bing.net/th/id/OIP.mY4zoC14qArVqQYRueLfvgHaFj?pid=Api&P=0&h=180", title: "Changu/Zuluk Package", price: "Rs. 2500", button: "Send Enquiry" },
    { img: "https://northbengaltourism.com/images/holiday/828x466_bhutan_1.jpg", title: "Bhutan Package", price: "Rs. 4500", button: "Send Enquiry" }
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="w-full py-8">
      {/* Sidebar */}
      <Sidebar
        title="Send Enquiry"
        isOpen={isSendEnquiry}
        onClose={() => setSendEnquiry(false)}
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between px-5 py-4 items-center gap-3">
        <h1 className="font-bold text-3xl md:text-4xl">Maya Best Seller</h1>

        <div onClick={() => navigate("/page2")} className="flex items-center cursor-pointer">
          <h1 className="font-bold text-blue-700">View All Packages</h1>
          <RiArrowDropRightLine className="text-blue-700 text-4xl" />
        </div>
      </div>

      {/* Slider */}
      <div className="px-3 sm:px-5">
        <Slider {...settings}>
          {data.map((item, index) => (
            <div key={index} className="p-2">
              <div className="bg-gray-100 rounded-xl shadow-md w-full max-w-sm mx-auto transform hover:scale-105 transition duration-300 cursor-pointer h-[300px]">
                <img src={item.img} alt={item.title} className="w-full h-40 object-cover rounded-t-xl" />
                <div className="text-center font-bold mt-3 px-2">{item.title}</div>
                <div className="text-center font-bold text-gray-700">{item.price}</div>
                <div className="flex justify-center mt-3 mb-4">
                  <button
                    onClick={() => setSendEnquiry(true)}
                    className="bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold w-full max-w-[200px] hover:bg-blue-800"
                  >
                    {item.button}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}





