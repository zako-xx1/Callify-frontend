"use client";

import { Star } from "lucide-react";
import Image from "next/image";

export default function TestimonialCard({
  rating,
  review,
  name,
  imgUrl,
  profession,
}) {
  return (
    <div className="w-[338px] h-[330px] mx-auto rounded-lg shadow-md hover:shadow-lg transition-shadow bg-white">
      <div className="p-6 space-y-4 py-8">
        {/* Rating Stars */}
        <div className="flex space-x-1">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className={`h-5 w-5 ${
                index < rating
                  ? "fill-primary2 text-primary2"
                  : "fill-gray-300 text-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Review Text */}
        <p className="text-muted-foreground">{review}</p>

        {/* Profile Section */}
        <div className="flex items-center space-x-4 pt-2">
          {/* Simple profile image with fallback */}
          <div className="relative h-16 w-16 rounded-full overflow-hidden bg-muted">
            <Image
              src={imgUrl}
              alt="Profile"
              width={500}
              height={500}
              className="h-full w-full object-cover"
              onError={(e) => {
                // If image fails to load, show initials
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />
          </div>

          <div>
            <h4 className="font-medium text-base">{name}</h4>
            <p className="text-sm text-gray-400">{profession}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
