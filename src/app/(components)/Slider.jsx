"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { TestimonialCard } from "@/components";
import { MoveLeft, MoveRight } from "lucide-react";

const Slider = ({ testimonials }) => {
  return (
    <div className="relative w-full">
      <Swiper
        modules={[Navigation]}
        slidesPerView={3}
        spaceBetween={0}
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        className="w-full"
      >
        {testimonials?.map((testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <TestimonialCard
              rating={testimonial.rating}
              review={testimonial.review}
              name={testimonial.name}
              imgUrl={testimonial.img}
              profession={testimonial.profession}
              key={testimonial.id}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <button className="prev-btn absolute -left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-md text-primary2 z-10">
        <MoveLeft />
      </button>
      <button className="next-btn absolute -right-4 top-1/2 -translate-y-1/2 bg-white text-primary2  p-2 rounded-md z-10">
        <MoveRight />
      </button>
    </div>
  );
};

export default Slider;
