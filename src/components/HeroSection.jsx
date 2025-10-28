import Image from "next/image";
import { CTABtn } from "@/components";
import Link from "next/link";

export default function HeroSection({ heading, para1, para2, imgPc, imgMob }) {
  return (
    <section className="max-w-[1240px]  mt-[80px] mx-auto ">
      <div className="container px-2 ">
        <div className="grid items-center gap-6 md:grid-cols-2 lg:gap-12">
          {/* Left side content */}
          <div className="flex flex-col items-center md:items-start text-center md:text-start gap-3">
            <h1 className="text-[24px]  lg:text-[48px] font-akira-expanded text-black leading-[120%] font-extrabold md:w-[400px]">
              {heading}
            </h1>
            <div className="max-w-[600px] text-primary1 md:text-sm lg:text-base xl:text-lg">
              <p className="mb-4">{para1}</p>
              <p>{para2}</p>
            </div>
           <Link href={'/explore-creator'}> <button className="btnPrimary  w-[184.5px] h-[52px] items-center flex gap-2 justify-center">Get Started <Image src={'/arrowR.svg'} width={28} height={28} /></button></Link>
          </div>

          {/* Right side image with overlays */}
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
            {/* Main rectangle image */}
            <div className="relative rounded-lg bg-background">
              {/* <img src={imgPc} alt="" className="w-[584px]" /> */}
              <Image
                src={imgPc}
                width={584}
                height={414.4}
                alt="Hero image"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
