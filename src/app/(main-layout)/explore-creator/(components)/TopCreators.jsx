import React from 'react'
import Cards from './Card';
import { CTABtn } from '@/components';
import Link from 'next/link';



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


const TopCreators = () => {
  return (
      <section className="text-black ">
      <div className="container px-20 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold font-akira expanded title-font mb-2">
            Top Creators
          </h1>
          <p className=" mx-auto text-wrap  text-base">
            Talk directly with experts, mentors, and creators in a seamless and
            interactive way. Join CALLIFY today!
          </p>
        </div>
        <div className="lg:flex md:flex sm:flex-wrap justify-center items-center gap-2 mb-8">
          <Cards/>
        </div>
        {/* <div className="flex justify-center items-center gap-4">
          <CTABtn text="Book Now"  bgColor={"pink"}/>
          <Link href={"/"} className="underline">
            Load More
          </Link>
        </div> */}
        <div className="flex flex-col sm:flex-row justify-center items-center px-4 py-4 gap-4">
  <CTABtn text="Book Now" bgColor="bg-primary2"  border="border-none" textcolor="text-primary1"   btnimage="/arrowbtn.svg"    />
  <Link href="/" className="underline text-center">
    Load More
  </Link>
</div>

      </div>
    </section>
  )
}

export default TopCreators