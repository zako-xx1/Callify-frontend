'use client';
import slash from '../../../../../public/slash.svg';
import React from 'react';
import Image from "next/image";

export const Headersection = ({ activeTab }) => {
  const backgroundColors = {
    'Model': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'Internet Personality': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'Career Guidance': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'Travel': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'sports': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'Education & Advice': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'Content Creator': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',
    'Birthday Wishes': 'bg-gradient-to-b from-[#f2a9fa] via-[#f7e0fa] to-[#FFFFFF]',

  };


  return (
    <div className={`w-full ${activeTab ? backgroundColors[activeTab] : 'bg-primary1'}`}>



      {/* Hero Text Section */}
      {!activeTab && (
       <div className="flex flex-col md:flex-row justify-around items-center py-[100px] max-w-[1204px] mx-auto h-full text-center md:text-left gap-8 md:gap-0">
  <h3 className="text-[36px] md:text-[48px] leading-[120%] font-akira-expanded text-primary2 w-full md:w-[356px]">
    EXPLORE CREATORS
  </h3>
  <Image src={slash} alt="slash" className="w-[40px] md:w-auto hidden lg:block" />
  <p className="w-full md:w-[400px] font-regular-poppins text-white px-4 md:px-0">
    Book 1-on-1 video calls with top experts, mentors, and influencers across various fields.
  </p>
</div>

        // <div className="flex justify-around w-[1204px] mx-auto items-center h-full ">

        //   {/* Heading */}
        //   <h1 className="text-[48px] leading-[120%] md:font-bold font-akira-expanded text-primary2 w-full md:w-auto">
        //     {activeTab || 'Explore Creators'}
        //   </h1>

        //   {/* Vector */}
        //   <Image src={slash} />

        //   {/* Paragraph */}
        //   <p className="text-white text-[20px] font-normal w-[470px]">
        //     Book 1-on-1 video calls with top experts, mentors, and influencers across various fields.
        //   </p>
        // </div>
      )}

      {/* Hero Image or Placeholder */}
      <div className="container mx-auto px-4 md:px-12 lg:px-16 pb-10">
        <div className="max-w-6xl mx-auto rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 h-auto md:h-[500px]">
            <div className="relative w-full h-full">
              {!activeTab ? (
                <Image
                  src="/heroimage.jpg"
                  width={1200}
                  height={458}
                  alt="Hero"
                  className="object-cover pb-[50px] rounded-md w-full h-72 sm:h-96 md:h-full"
                />
              ) : (
                <div className="w-full h-72 sm:h-96 md:h-full bg-transparent rounded-md flex flex-col md:flex-row items-center text-center md:text-left px-4 md:px-8 py-8 gap-4 md:gap-12">
                  <h1 className="text-2xl lg:mt-0 mt-[50px]  sm:text-3xl md:text-4xl font-akira font-light text-primary2 w-full md:w-auto">
                    {activeTab}
                  </h1>
                  <Image src="/Vector.png" width={30} height={30} alt="Vector" className='hidden lg:block' />
                  <p className="text-black text-base sm:text-lg w-full md:max-w-[50%]">
                    Book 1-on-1 video calls with top experts, mentors, and influencers across various fields.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
