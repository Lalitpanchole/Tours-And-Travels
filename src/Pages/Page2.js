import React, { useState } from 'react';

// ---------------- Tour Card ----------------
const TourCard = ({ img, nights, title, price, oldPrice, discount, location, onEnquiry }) => {
  return (
    <div className="mt-10 flex flex-col sm:flex-row w-full max-w-[600px] bg-white px-2 py-5 rounded-2xl shadow-2xl">
      <img
        className="h-48 w-full sm:w-48 sm:h-48 rounded-xl object-cover"
        src={img}
        alt={title}
      />
      <div className="px-0 sm:px-5 mt-4 sm:mt-0">
        <h1 className="text-cyan-400 font-bold">{nights}</h1>
        <h1 className="text-xl font-bold">{title}</h1>
        <span className="font-bold">Starting @</span>
        <h1 className="text-cyan-800 font-bold">
          Rs {price}{" "}
          <span className="line-through text-gray-500">Rs.{oldPrice}</span> ({discount}% OFF)
        </h1>
        <span className="font-semibold">{location}</span>

        {/* Hotel Selection */}
        <div className="mt-2">
          <h1 className="text-xl font-extrabold">Choose your Hotel Stay:</h1>
          <div className="flex flex-wrap gap-4 font-semibold mt-1">
            <label>
              <input type="radio" name={`${title}-hotel`} /> Standard
            </label>
            <label>
              <input type="radio" name={`${title}-hotel`} /> Deluxe
            </label>
            <label>
              <input type="radio" name={`${title}-hotel`} /> Super Deluxe
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 py-3">
          <button
            onClick={onEnquiry}
            className="font-bold text-lg bg-red-700 hover:bg-red-600 text-white px-3 py-2 rounded-xl"
          >
            Send Enquiry
          </button>
          <button className="font-bold text-lg text-black px-3 py-2 rounded-2xl border-2 border-black">
            View Packages
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------------- Enquiry Sidebar ----------------
const EnquirySidebar = ({ title, onClose }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Successful Now 🎉");
    onClose(); // close sidebar after submission
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
      <div className="bg-white w-80 h-full shadow-lg p-4 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">{title}</h2>
          <button onClick={onClose} className="text-red-500 font-bold">X</button>
        </div>

        {/* Enquiry Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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

// ---------------- Main Page ----------------
export default function Page2() {
  const [isSendOpen, setSendOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const packages = [
    {
      img: 'https://img.veenaworld.com/wp-content/uploads/2023/04/Things-To-Do-in-Gangtok-Experience-a-Vacation-Like-Never-Before.jpg',
      nights: '03 Nights / 04 Days',
      title: 'Gangtok Tour',
      price: 6200,
      oldPrice: 7500,
      discount: 17,
      location: 'Gangtok 3N'
    },
    {
      img: 'https://www.esikkimtourism.in/wp-content/uploads/2019/03/spellbinding-sikkim-tourr.jpg',
      nights: '07 Nights / 08 Days',
      title: 'Gangtok Pelling Darjeeling Tour',
      price: 10200,
      oldPrice: 13000,
      discount: 22,
      location: 'Gangtok 3N + Pelling 2N'
    },
    {
      img: 'https://www.esikkimtourism.in/wp-content/uploads/2019/03/with-yak.jpg',
      nights: '04 Nights / 05 Days',
      title: 'Extended Gangtok Pelling Darjeeling',
      price: 8800,
      oldPrice: 11000,
      discount: 20,
      location: 'Gangtok 2N + Lachung 2N'
    },
    {
      img: 'https://www.esikkimtourism.in/wp-content/uploads/2019/03/blisfull-sikkim-and-darjeeling-box.jpg',
      nights: '07 Nights / 08 Days',
      title: 'Blissfull Sikkim Darjeeling Pelling',
      price: 8800,
      oldPrice: 11000,
      discount: 20,
      location: 'Gangtok 2N + Lachung 2N'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="relative w-full h-96">
        <img
          className="w-full h-96 mt-10 object-cover"
          src="https://www.remotelands.com/travelogues/app/uploads/2019/12/Sikkim-India-1-1080x540.jpg"
          alt="Sikkim"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="font-bold text-2xl md:text-5xl mb-3">
            Sikkim Tour Packages Starting @ Rs. 6,200
          </h1>
          <h2 className="font-bold text-lg md:text-2xl">
            Discover the Enchanting Beauty of The Kangchenjunga While
          </h2>
          <h2 className="font-bold text-lg md:text-2xl mb-5">
            Romancing the Magical Beauty of Sikkim
          </h2>
          <button className="font-bold text-lg md:text-xl bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
            View Package
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="mt-8 px-4 md:px-20 text-center">
        <h1 className="font-bold text-3xl md:text-5xl mb-6">Sikkim Tour Packages</h1>
        <p className="font-semibold text-gray-700 leading-relaxed max-w-4xl mx-auto">
          If you want to enjoy the natural ambiance and the vicinity of Sikkim & Gangtok, our cheap & luxury tour packages allow you to explore the ethnical blend of the Lepchas, Bhutias, Nepalis and their culture, tradition, the way they live and many more things about them. Our special Sikkim tour packages will drive you to the highest mountain passes of the world which also acted as a major part on the ancient trade route. We understand your travelling needs and hence we have recently designed Sikkim-Gangtok tour packages for 2025 and 2026, to give you entirely memorable experience.
        </p>
      </div>

      {/* Packages */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 place-items-center">
        {packages.map((pkg, index) => (
          <TourCard
            key={index}
            {...pkg}
            onEnquiry={() => {
              setSelectedPackage(pkg);
              setSendOpen(true);
            }}
          />
        ))}
      </div>

      {/* Sidebar Enquiry */}
      {isSendOpen && (
        <EnquirySidebar
          title={selectedPackage?.title}
          onClose={() => setSendOpen(false)}
        />
      )}
    </>
  );
}

