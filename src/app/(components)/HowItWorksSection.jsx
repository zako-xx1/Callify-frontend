import React from "react";
import { CTABtn, HIWCard } from "@/components";
import Link from "next/link";
// import { image } from "@heroui/react/dist";

const cardsData = [
  {
    id: 1,
    heading: "Browse Experts",
    subHeading: "Find professionals, mentors, or creators in your field of interest.",
    imgUrl: "/hiw_images/card1.png",
  },
  {
    id: 2,
    heading: "Book a Call",
    subHeading: "Choose a suitable time and duration",
    imgUrl: "/hiw_images/card2.png",
  },
  {
    id: 3,
    heading: "Join & Learn",
    subHeading: "Get insights via live video chat.",
    imgUrl: "/hiw_images/card3.png",
  },
];
const HowItWorksSection = () => {
  return (
    <section className="text-primary1 bg-none lg:bg-primary2 h-[1780px] lg:h-[840px] mt-[80px]">
      <div className="container  mx-auto py-[68px]">
        <div className="text-center">
          <h1 className="lg:text-[48px] text-[24px] font-akira-expanded mb-2">
            HOW IT WORKS
          </h1>
          <p className="max-w-[764px] mx-auto lg:text-[24px] text-[14px]">
            Talk directly with experts, mentors, and creators in a seamless and
            interactive way. Join CALLIFY today!
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
          {cardsData.map((card) => (
            <HIWCard
              heading={card.heading}
              subHeading={card.subHeading}
              key={card.id}
              number={card.id}
              browse={card.browse}
              imgUrl={card.imgUrl}
            />
          ))}
        </div>
        <div className="flex justify-center items-center gap-4">
         <Link href={"/explore-creator"} > <CTABtn  text="Book a Call" bgColor={'#040404'} color={"#ED47FF"} /></Link>
          <Link href={"/explore-creator"} className="underline font-bold">
            Start Connecting
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
