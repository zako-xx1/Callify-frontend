import React from "react";
import { FAQCard, CTABtn } from "@/components";
import Link from "next/link";
import FAQAccordion from "./FAQAccordion";
const faqs = [
  {
    id: 1,
    question: "Can I reschedule a call on CALLIFY?",
    answer:
      "Yes, you can reschedule a call up to 24 hours before the scheduled time, unless the creator(s) are live.",
  },
  {
    id: 2,
    question: "How can I become a creator on CALLIFY?",
    answer:
      "You can become a creator by signing up on the CALLIFY website. (Join Talent Page)",
  },
  {
    id: 3,
    question: "What payment methods are accepted on CALLIFY?",
    answer:
      "CALLIFY accepts VISA, Mastercard, American Express, and Discover.",
  },
  {
    id: 4,
    question: "How do I book a call on CALLIFY?",
    answer:
      "Search for the creator you'd like to book a call with, select a date and time, add any accessibility instructions in the chat box, send payment, and await order confirmation.",
  },
];

const FAQsSection = () => {
  return (
    <section className="text-primary1">
      <div className="container px-12  mx-auto">
        <div className="flex flex-col text-center w-full mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold title-font mb-2 font-akira-expanded">
            FAQ&apos;S
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Find answers to common questions about using Callify.
          </p>
        </div>
        <FAQAccordion items={faqs} className="mb-10" />
        <div className="flex justify-center items-center gap-4">
          <Link href={'/contact'}> <CTABtn text="Contact" bgColor="#040404" color="#ED47FF" border="border-none" btnimage="/pinkarrowbtn.png" /></Link>
          <Link href={"/contact"} className="underline font-bold">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQsSection;
