import React from "react";
import { CTABtn } from "@/components";
import Link from "next/link";
import PricingCard from "./PricingCard";

const pricingData = [
  {
    id: 1,
    time: 15,
    price: 29,
    plan: "Starter",
    btnText: "Book now",
    features: [
      "Quick insights & advice",
      "Perfect for brief questions",
      "No follow-up support",
      "Perfect for brief questions",
    ],
  },
  {
    id: 2,
    time: 30,
    price: 55,
    plan: "Growth",
    btnText: "Book this Plan",
    features: [
      "In-depth discussion",
      "Personalized guidance",
      "Perfect for brief questions",
      "Session recording included",
    ],
  },
  {
    id: 3,
    time: 60,
    price: 99,
    plan: "Premium",
    btnText: "Get Started",
    features: [
      "Full strategy session",
      "Detailed action plan",
      "Follow-up email",
      "Session recording included",
    ],
  },
];
const PricingSection = () => {
  return (
    <section className="text-primary1 bg-primary2 mb-10">
      <div className="container px-24 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold title-font mb-2">
            CALL PRICING PLANS
          </h1>
          <p className="lg:w-1/3 mx-auto leading-relaxed text-base">
            Choose the perfect plan for your needs. Whether it&apos;s a quick chat or
            an in-depth session, we&apos;ve got you covered!
          </p>
        </div>

        <div className="flex justify-center items-center gap-8 mb-8">
          {pricingData.map((pricing) => (
            <PricingCard
              plan={pricing.plan}
              price={pricing.price}
              time={pricing.time}
              btnText={pricing.btnText}
              features={pricing.features}
              key={pricing.id}
            />
          ))}
        </div>
        <div className="flex justify-center items-center gap-4">
          <CTABtn text="Book a Call" />
          <Link href={"/"} className="underline">
            Start Connecting
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
