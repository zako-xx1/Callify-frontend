import Link from "next/link";
import { CTABtn } from "@/components";
import Image from "next/image";

export default function HomeHeroSection() {
  return (
    <div className="w-full bg-primary2 h-[900px]">
      {/* Hero content - centered */}
      <div className="container p-5 mx-auto  flex flex-col items-center text-center">
        <h1 className="text-[24px]  lg:text-[48px]  sm:text-[24px] sm:w-[394px]  text-black  lg:w-[764px] font-[700] sm:leading-[130%] sm:tracking-[2px]  font-akira-expanded lg:leading-[120%] mt-[68px]">
          CONNECT & GROW WITH PERSONALIZED 1:1 VIDEO CALLS!
        </h1>
        <p className="text-[14px] text-black lg:text-[24px] sm:text-[14px]   sm:w-[352px] sm:h-[51px] lg:w-[764px]">
          Talk directly with experts, mentors, and creators in a seamless and
          interactive way. Join CALLIFY today!
        </p>
        <div className="flex mt-[24px] justify-center items-center gap-4">
         <Link href={'/explore-creator'}> <CTABtn text="Book a Call" bgColor="#040404" color="#ED47FF" border="border-none" btnimage="/pinkarrowbtn.png" /></Link>
          <Link href={"/explore-creator"} className="underline text-black font-bold">
            Start Connecting
          </Link>
        </div>
      </div>

      <div className="flex p-5 flex-col md:flex-row  max-[1240px] mx-auto justify-center gap-4 ">
          <Image
            src="/hero1/hero2.png"
            alt="Hero Image"
            width={888}
            height={406}
            className="object-cover mt-10"
          />
        {/* Show /mobbg.jpg on small screens, /hero1/hero1.svg on large screens */}
        <Image
          src="/mobbg.jpg"
          alt="Mobile Hero Image"
          width={888}
          height={406}
          className="object-cover mt-[0px] w-[888px] h-[194px] rounded-[10px] block lg:hidden"
        />
        {/* <img src="/hero1/hero1.png" alt="" /> */}
        <Image
          src="/hero1/hero1.png"
          alt="Hero Image"
          width={290}
          height={446}
          className="object-cover mt-[0px] lg:mt-10 w-[888px] h-[190px] lg:w-[290px] lg:h-full rounded-[10px] hidden lg:block"
        />
      </div>
    </div>
  );
}