import React from "react";
import { CTABtn } from ".";
import Link from "next/link";

const CTA = () => {
  return (
    <section className="w-full mt-[80px]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pb-12">
        <div className="flex flex-col md:flex-row items-center bg-primary2 px-6 sm:px-10 lg:px-16 py-10 sm:py-14 lg:py-16 rounded-xl gap-6 md:gap-0">
          
          {/* Text Section */}
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h1 className="text-[30px] sm:text-[30px] lg:text-4xl font-semibold text-white mb-2">
              Join CALLIFY
            </h1>
            <h1 className="text-[30px] sm:text-[30px] lg:text-4xl font-semibold text-white">
              & Start Booking Today!
            </h1>
          </div>

          {/* Buttons Section */}
          <div className="flex md:ml-auto md:mr-0 mx-auto items-center flex-shrink-0 flex-col justify-center sm:flex-row gap-4 w-full md:w-auto">
            <div className="w-full sm:w-auto">
             <Link href={'/explore-creator'}> <CTABtn 
                text="Get Started Now" 
                color="#ED47FF" 
                bgColor="#040404" 
                border="border-none" 
                btnimage={'/pinkarrowbtn.png'} 
                classNames="!w-full sm:w-[200px] !bg-[#040404] !text-[#ED47FF] hover:!bg-[#1a1a1a] transition-colors duration-300"
              />
              </Link>
            </div>
            <div className="w-full sm:w-auto">
            <Link href={'/explore-creator'}>  <CTABtn 
                text="Book a Call" 
                color="#040404" 
                bgColor="transparent" 
                btnimage={'/arrowbtn.svg'} 
                classNames="border-[2px] border-[#040404] !bg-[#ED47FF] !text-[#040404] hover:!bg-[#d63df0] transition-colors duration-300 !w-full sm:w-[200px]"
              /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;