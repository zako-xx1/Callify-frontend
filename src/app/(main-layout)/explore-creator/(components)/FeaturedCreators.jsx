'use client'

import React from 'react'
import { CreatorCard, CTABtn } from "@/components/";
import Link from "next/link";
import Cards from './Card';



const creators = [
  {
    id: 1,
    img: "/profile.png",
    name: "Creator Name",
  },
  {
    id: 2,
    img: "/featured/img2.png",
    name: "Creator Name",
  },
  {
    id: 3,
    img: "/featured/img3.png",
    name: "Creator Name",
  },
  {
    id: 4,
    img: "/featured/img4.png",
    name: "Creator Name",
  },
];



const FeaturedCreators = () => {
   return (
    <section className="text-black ">
      <div className="container px-20 py-24 mx-auto max-w-[1440px]">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold font-akira expanded title-font mb-2">
            FEATURED CREATORS
          </h1>
          <p className=" mx-auto text-wrap  text-base">
            Talk directly with experts, mentors, and creators in a seamless and
            interactive way. Join CALLIFY today!
          </p>
        </div>
          <Cards/>
       
        {/* <div className="flex justify-center items-center gap-4">
          <CTABtn text="Book Now"  bgColor={"pink"}/>
          <Link href={"/"} className="underline">
            Load More
          </Link>
        </div> */}
              <div className="flex flex-col sm:flex-row justify-center px-4 py-4 items-center gap-4">
  <CTABtn text="Book Now" bgColor="bg-primary2"  border="border-none" color="primary1"   btnimage={"/arrowbtn.svg"}    />
  <Link href="/" className="underline text-center">
    Load More
  </Link>
</div>
      </div>
    </section>
  );
}

export default FeaturedCreators