import React from "react";
import { CTABtn } from "@/components/";
import Slider from "./Slider";

const testimonials = [
  {
    id: 1,
    rating: 3,
    review:
      "The product exceeded all my expectations. The quality is outstanding and the customer service was exceptional. I would highly recommend this to anyone looking for a reliable solution.",
    img: "/profile.png",
    name: "Sophia M.",
    profession: "Entrepreneur",
  },
  {
    id: 2,
    rating: 5,
    review:
      "The product exceeded all my expectations. The quality is outstanding and the customer service was exceptional. I would highly recommend this to anyone looking for a reliable solution.",
    img: "/profile.png",
    name: "James R.",
    profession: "Digital Creator",
  },
  {
    id: 3,
    rating: 5,
    review:
      "The product exceeded all my expectations. The quality is outstanding and the customer service was exceptional. I would highly recommend this to anyone looking for a reliable solution.",
    img: "/profile.png",
    name: "Olivia T.",
    profession: "Marketing Specialist",
  },
  {
    id: 4,
    rating: 5,
    review:
      "The product exceeded all my expectations. The quality is outstanding and the customer service was exceptional. I would highly recommend this to anyone looking for a reliable solution.",
    img: "/profile.png",
    name: "Alan",
    profession: "Designer",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="text-primary1 bg-primary2">
      <div className="container px-12 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold title-font mb-2">
            WHAT OUR USERS SAY
          </h1>
          <p className="lg:w-1/3 mx-auto leading-relaxed text-base">
            Hear from our satisfied users who have connected with experts,
            mentors, and creators through CALLIFY.
          </p>
        </div>
        <Slider testimonials={testimonials} />
        {/* <div className="flex justify-center items-center gap-4 mb-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              rating={testimonial.rating}
              review={testimonial.review}
              name={testimonial.name}
              imgUrl={testimonial.img}
              profession={testimonial.profession}
              key={testimonial.id}
            />
          ))}
        </div> */}
        <div className="flex justify-center items-center gap-4 mt-12">
          <CTABtn text="Find a Creator Now" bgColor="bg-primary1" textcolor="text-primary2" border="border-none" btnimage="/pinkarrowbtn.png"/>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
