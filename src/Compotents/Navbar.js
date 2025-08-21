import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import logo from '../Compotents/photo/13.jpg';
import { useNavigate } from "react-router-dom";
const Sidebar = ({ title, sections, isOpen, onClose }) => {
  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-all duration-500 ${
        isOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='w-[90%] md:w-[1000px] h-96 bg-white absolute top-0 left-1/2 transform -translate-x-1/2 mt-20 z-50 transition-all duration-500 rounded-lg overflow-y-auto'
      >
        <div className='p-4 flex justify-between items-center border-b'>
          <h2 className='text-lg font-bold'>{title}</h2>
          <button onClick={onClose}><X size={24} /></button>
        </div>
        <div className='flex flex-wrap'>
          {sections.map((section, idx) => (
            <ul key={idx} className='p-4 space-y-3 font-semibold w-1/2 md:w-1/4'>
              <li className='font-bold text-blue-400'><a href="#">{section.title}</a></li>
              {section.items.map((item, i) => (
                <li key={i}><a href="#">{item}</a></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
   const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDestinationsOpen, setDestinationsOpen] = useState(false);
  const [isGuideOpen, setGuideOpen] = useState(false);
  const [isPackagesOpen, setPackagesOpen] = useState(false)

  const destinationSections = [
    { title: "East Sikkim", items: ["Aritar", "Gantok", "Kungtok", "Nathang Valley", "Rangpo", "RaniPool", "Zuluk"] },
    { title: "North Sikkim", items: ["Chungthang", "Lachung", "Lachen", "Mangan", "Singhik", "Thungu Valley"] },
    { title: "West Sikkim", items: ["Geyzing", "Kaluk", "Legship", "Pelling", "Rinchenpong", "Uttavey"] },
    { title: "South Sikkim", items: ["Jorethang", "Namchi", "Ravangla", "Ramtek"] },
  ];

  const guideSections = [
    { title: "Places To Visit In", items: ["Aritar", "Gantok", "Kungtok", "Nathang Valley", "Rangpo", "RaniPool", "Zuluk"] },
    { title: "Things To Do Sikkim", items: ["Chungthang", "Lachung", "Lachen", "Mangan", "Singhik", "Thungu Valley"] },
    { title: "How To Reach", items: ["Geyzing", "Kaluk", "Legship", "Pelling", "Rinchenpong", "Uttavey"] },
    { title: "Best Time To Visit", items: ["Aritar", "Gantok", "Kungtok", "Nathang Valley", "Rangpo", "RaniPool", "Zuluk"] },
  ];
  const PackageSections = [
     {title: "Sikkim Best Sellers", items: ["Gantok Tour (3 Nights)", "Gantok Pelling Darjeeling Tour (7 Nights)", "Gantok Lachung Pelling Tour (7 Nights)", "Gantok Lachung Pelling Tour (4 Nights)"] },

         { title: "Sikkem Tours By Duration", items: ["3 Nights/4 Days", "4 Nights/5", "5 Nights/6 Days", "6 Nights/7 Days", "7 Nights/8 Days"] },

         { title: "Sikkem Honeymoon Packages", items: ["Spectacular Sikkem Honeymoon Packages", "Fly With Your love To Sikkem", "Romance In Sikkem", 'Be The Romeo To your Juliest In Sikkems','Embrace your love In Skkiem']}
  ]
  return (
    <>
      {/* Sidebar Popups */}
      <Sidebar
        title="Destinations & Attractions"
        sections={destinationSections}
        isOpen={isDestinationsOpen}
        onClose={() => setDestinationsOpen(false)}
      />
      <Sidebar
        title="Guide Tour"
        sections={guideSections}
        isOpen={isGuideOpen}
        onClose={() => setGuideOpen(false)}
      />
<Sidebar
  title="Sikkim Tour Packages"
  sections={PackageSections} // this was mistakenly guideSections
  isOpen={isPackagesOpen}
  onClose={() => setPackagesOpen(false)}
/>

      {/* Navbar */}
      <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <img onClick={() => navigate("/")} className='h-16' src={logo} alt="logo" />

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 text-gray-700 font-bold items-center justify-center">
            <li onClick={() => navigate("/")}><a href="#">Home</a></li>
            <li onClick={() => setDestinationsOpen(true)} className='cursor-pointer flex items-center space-x-1'>
              <a>Destinations & Attractions</a>
              <IoMdArrowDropdown className='my-1' />
            </li>
            <li onClick={() => setGuideOpen(true)} className='flex items-center space-x-1 cursor-pointer'>
              <a>Tour Guide</a>
              <IoMdArrowDropdown className='my-1' />
            </li>
            <li onClick={() => setPackagesOpen(true)} className='flex items-center space-x-1'>
              <a href="#">Sikkim Tour Packages</a>
              <IoMdArrowDropdown className='my-1' />
            </li>
            <li className='flex items-center space-x-2'>
              <FaPhoneAlt className='my-1 text-blue-700' />
              <a href="#">+91 7423-567-123</a>
            </li>
            <li className='border-2 bg-blue-700 w-32 h-12 flex items-center justify-center rounded-xl cursor-pointer'>
              <a className='py-2 text-white font-bold'>Enquiry Now</a>
            </li>
          </ul>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <ul className="md:hidden px-4 pb-4 bg-white space-y-3 text-gray-700 font-bold">
            <li><a href="#">Home</a></li>
            <li onClick={() => setDestinationsOpen(true)} className='flex items-center space-x-2'>
              <a>Destinations & Attractions</a>
              <IoMdArrowDropdown className='my-1' />
            </li>
            <li onClick={() => setGuideOpen(true)} className='flex items-center space-x-2'>
              <a>Tour Guide</a>
              <IoMdArrowDropdown className='my-1' />
            </li>
            <li onClick={() => setPackagesOpen(true)} className='flex items-center space-x-2'>
              <a href="#">Sikkim Tour Packages</a>
              <IoMdArrowDropdown className='my-1' />
            </li>
            <li className='flex items-center space-x-2'>
              <FaPhoneAlt className='my-1 text-blue-700' />
              <a href="#">+91 7423-567-123</a>
            </li>
            <li className='border-2 bg-blue-700 w-32 h-12 flex items-center justify-center rounded-xl'>
              <a className='py-2 text-white font-bold'>Enquiry Now</a>
            </li>
          </ul>
        )}
      </nav>
    </>
  );
};

export default Navbar;




