import React from 'react';

export default function Page() {
  return (
    <div className='w-full bg-red-600 flex flex-col md:flex-row items-center justify-between px-5 py-10 relative overflow-hidden'>

      {/* Left content */}
      <div className='space-y-5 w-full md:w-1/2 z-10'>
        <h1 className='font-bold text-2xl text-white'>Looking to explore something</h1>
        <h1 className='font-extrabold text-4xl sm:text-5xl text-white'>Specific?</h1>
        <p className='font-semibold text-white'>Let our expert help you make your own package</p>

        <div className='flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0'>
          <input
            type='text'
            placeholder='Your Name'
            className='h-12 w-full sm:w-72 px-4 font-semibold rounded-md focus:outline-none'
          />
          <input
            type='text'
            placeholder='Your Number'
            className='h-12 w-full sm:w-72 px-4 font-semibold rounded-md focus:outline-none'
          />
        </div>

        <button className='w-full sm:w-40 h-12 font-bold bg-black text-white rounded-md'>
          Submit
        </button>
      </div>

      {/* Right side circles (hidden on mobile) */}
      <div className='hidden md:block relative w-72 h-72 mt-10 md:mt-0'>
        <div className='absolute top-0 left-10 w-48 h-48 border-[40px] border-black rounded-full'></div>
        <div className='absolute top-20 -left-16 my-28 w-24 h-24 border-[36px] border-black rounded-full'></div>
      </div>
    </div>
  );
}
