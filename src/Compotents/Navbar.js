import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Optional: Lucide icons
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import logo from '../Compotents/photo/13.jpg'
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
       <img className='h-16' src={logo}></img>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <ul className="hidden md:flex space-x-6 text-gray-700 font-bold items-center justify-center">
          <li className='flex space-x-1'><a href="#">Home</a></li>
          <li className='flex space-x-1'><a href="#">Destinations & Attractions</a><IoMdArrowDropdown className='my-1'/></li>
          <li className='flex space-x-1'><a href="#">Tour Gouide</a><IoMdArrowDropdown className='my-1'/></li>
          <li className='flex space-x-1'><a href="#">Sikkim Tour Packages</a><IoMdArrowDropdown className='my-1'/></li>
           <li className='flex space-x-2'><FaPhoneAlt className='my-1 text-blue-700'/><a href="#">+91 7423-567-123</a></li>
             <li className='border-2 bg-blue-700 w-32 h-12 flex item-center justify-center rounded-xl'><a className='py-2 text-white font-bold'>Enuiry Now</a></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden px-4 pb-4 bg-white space-y-3 text-gray-700 font-bold">
          <li className='flex space-x-2'><a href="#">Home</a></li>
          <li className='flex space-x-2'><a href="#">Destinations & Attractions</a><IoMdArrowDropdown className='my-1'/></li>
          <li className='flex space-x-2'><a href="#">Tour Gouide</a><IoMdArrowDropdown className='my-1'/></li>
          <li className='flex space-x-2'><a href="#">Sikkim Tour Packages</a><IoMdArrowDropdown className='my-1'/></li>
          <li className='flex space-x-2'><FaPhoneAlt className='my-1 text-blue-700'/><a href="#">+91 7423-567-123</a></li>
             <li className='border-2 bg-blue-700 w-32 h-12 flex item-center justify-center rounded-xl'><a className='py-2 text-white font-bold'>Enuiry Now</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;

