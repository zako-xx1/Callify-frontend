import Image from "next/image";
import { CTABtn } from "@/components";
import detail1 from "../../../../../../public/detail1.svg"

export default function CreatorHeroSection({ heading, para1, para2, imgPc }) {
  return (
    <section className="max-w-[1240px] text-black mt-[80px] mx-auto">
      <div className="container px-4 ">
        <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-2 lg:gap-12">
          {/* Left side content */}
          <div className="flex flex-col gap-3 sm:gap-4 text-center md:text-left">
            {/* Responsive heading */}
            <h1 className="text-[28px] sm:text-[36px] md:text-[40px] lg:text-[48px] font-akira-expanded leading-[120%] font-extrabold max-w-full md:max-w-[400px] lg:max-w-[500px]">
              {heading}
            </h1>

            {/* Responsive paragraph text */}
            <div className="max-w-full sm:max-w-[500px] md:max-w-[600px] text-primary1 text-sm sm:text-base md:text-sm lg:text-base xl:text-lg">
              <p className="mb-3">{para1}</p>
              <p>{para2}</p>
            </div>

            {/* Responsive CTA button */}
            <div className="flex justify-center md:justify-start">
              <CTABtn
                classNames={'w-[184px] h-[48px] sm:h-[52px]'}
                bgColor={"#ED47FF"}
                text={"Get Started"}
              />
            </div>
          </div>

          {/* Right side image with overlays */}
          <div className="relative flex justify-center mx-auto w-full max-w-[400px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-none order-first md:order-last">
            {/* Main rectangle image */}
            <div className="relative rounded-lg bg-background">
              <Image
                src={imgPc}
                width={300}
                height={300}
                alt="Hero image"
                className=" object-cover rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
