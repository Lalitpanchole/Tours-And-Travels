import { TbPackages } from "react-icons/tb";
import { FaRegSmile, FaUserCog } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
export default function Hero() {
   const navigate = useNavigate();
  return (
    <div className="w-full mt-28 px-4 md:px-10">
      {/* Title Section */}
      <div className="text-center md:text-left font-extrabold">
        <h1 className="text-lg sm:text-xl md:text-4xl">
          Let us plan you a Perfect Sikkim
        </h1>
        <h1 className="text-3xl sm:text-4xl md:text-8xl">Holiday</h1>
      </div>

      {/* Image Section */}
      <div className="w-full flex justify-center md:justify-end md:-mt-36 mt-7">
        <img
          className="w-48 h-32 sm:w-64 sm:h-40 md:w-[550px] md:h-[350px] rounded-full shadow-xl object-cover"
          src="https://www.travelholicq.com/wp-content/uploads/2019/12/Charming-Lakes-That-You-Must-Visit-In-Sikkim.jpg"
          alt="Sikkim"
        />
      </div>

      {/* Drop List / Search Box */}
      <div className="bg-white w-full max-w-2xl h-auto p-4 sm:py-6 shadow-xl rounded-2xl md:mt-[-9rem] flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-between my-10">
        
        {/* Type of Packages */}
        <div className="relative w-full">
          <select
            defaultValue="type"
            className="w-full border-none outline-none appearance-none px-3 py-2 text-base sm:text-lg md:text-xl font-bold rounded-lg bg-gray-100 cursor-pointer"
          >
            <option value="type" disabled>Type of Packages</option>
            <option value="best">Best Seller</option>
            <option value="family">Family/Leisure</option>
            <option value="honeymoon">Honeymoon</option>
          </select>
          <IoMdArrowDropdown className="absolute right-3 top-1/2 -translate-y-1/2 text-xl sm:text-2xl pointer-events-none text-gray-600" />
        </div>

        {/* Number of Nights */}
        <div className="relative w-full">
          <select
            defaultValue="type"
            className="w-full border-none outline-none appearance-none px-3 py-2 text-base sm:text-lg md:text-xl font-bold rounded-lg bg-gray-100 cursor-pointer"
          >
            <option value="type" disabled>Number of Nights</option>
            <option value="0-5">0-5 Nights</option>
            <option value="6-8">6-8 Nights</option>
            <option value="8+">8 or More Nights</option>
          </select>
          <IoMdArrowDropdown className="absolute right-3 top-1/2 -translate-y-1/2 text-xl sm:text-2xl pointer-events-none text-gray-600" />
        </div>

        {/* Button */}
        <button onClick={() => navigate("/page2")} className="w-full sm:w-96 h-12 sm:h-14 bg-blue-700 text-white font-extrabold rounded-lg hover:bg-blue-800 transition">
          Show Packages
        </button>
      </div>

      {/* Stats Section */}
      <div className="md:mt-20 flex flex-wrap gap-5 md:gap-10 font-extrabold justify-center md:justify-start">
        <div className="flex items-center space-x-3">
          <TbPackages className="text-xl sm:text-2xl md:text-3xl text-blue-700" />
          <div className="text-center md:text-left">
            <h1 className="text-lg sm:text-xl">100+</h1>
            <p className="text-gray-500 text-sm sm:text-base">Packages</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FaRegSmile className="text-xl sm:text-2xl md:text-3xl text-yellow-600" />
          <div className="text-center md:text-left">
            <h1 className="text-lg sm:text-xl">5000+</h1>
            <p className="text-gray-500 text-sm sm:text-base">Customers</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <FaUserCog className="text-xl sm:text-2xl md:text-3xl text-green-600" />
          <div className="text-center md:text-left">
            <h1 className="text-lg sm:text-xl">24x7</h1>
            <p className="text-gray-500 text-sm sm:text-base">Support</p>
          </div>
        </div>
      </div>
    </div>
  );
}





