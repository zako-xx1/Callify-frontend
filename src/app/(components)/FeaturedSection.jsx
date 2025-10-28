'use client'
import React, { useEffect } from "react";
import { CreatorCard, CTABtn } from "@/components/";
import Link from "next/link";
import Cards from "../(main-layout)/explore-creator/(components)/Card";
import { useGetAllCreators } from "../(main-layout)/explore-creator/queries";
import { SectionLoader } from "./Loader";

const FeaturedSection = () => {
  const { mutate: fetchCreators, isPending, error, data } = useGetAllCreators()
  console.log(isPending, "is pending he yeh");
  useEffect(() => {
    const payload = {}
    fetchCreators(payload);
  }, []);
  return (
    <section className="text-black ">
      <div className="container  py-24 ">
        <div className="flex flex-col text-center w-full mb-[50px]">
          <h1 className="font-akira-expanded  text-[24px] lg:text-[48px]">
            FEATURED CREATORS
          </h1>
          <p className="leading-relaxed text-[14px] lg:text-[24px]">
            Talk directly with experts, mentors, and creators in a seamless and interactive way. Join CALLIFY today!
          </p>
        </div>
        <div className="flex justify-center items-center gap-5">
          {isPending ? <SectionLoader/>:(
            <Cards data={data} widthprop="w-[300px]" heightprop="h-[416px]" imagewidth="w-[280px]" imageheight="h-[308px]" contentwidth="w-[280px]" contentheight="h-[88px]" gapprop="gap-[10px]" />
          )}
        </div>
        <div className="flex justify-center items-center gap-4">
        <Link href={"/explore-creator"}>  <CTABtn text="Book a Call" bgColor="#040404" color="#ED47FF" border="border-none" btnimage="/pinkarrowbtn.png" /></Link>
          <Link href={"/explore-creator"} className="underline font-bold">
            Start Connecting
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
