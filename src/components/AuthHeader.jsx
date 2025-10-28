import Link from "next/link";
import { CTABtn } from "@/components";
import arrowR from '../../public/arrowR.svg';
import Image from "next/image";
export default function AuthHeader({ goto, heading, tagline, cta }) {
  return (
    <header className="w-full text-black h-[392px] flex flex-col items-center justify-center px-4 text-center bg-gradient-to-b from-primary2/80 to-white">
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="responsive-headings-text font-akira-expanded font-[700] leading-[120%]">
          {heading}
        </h1>
        <p className="responsive-sub-headings-text max-w-2xl mx-auto pb-4">
          {tagline}
        </p>
        {cta ? (
          <div className="flex justify-center items-center">
            <button
              // onClick={handleScroll}
              className="h-[56px] bg-[#ED47FF] w-[221.5px] flex justify-center items-center rounded-[10px] font-[500] gap-2 text-black hover:bg-opacity-90 transition-all duration-200">
              Continue
              <Image src={arrowR} alt="Continue" />
            </button>
            {/* <CTABtn text={cta} bgColor={"pink"} /> */}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 ">
            <button
              className="h-[56px] bg-[#ED47FF] w-[221.5px] flex justify-center items-center rounded-[10px] font-[500] gap-2 text-black hover:bg-opacity-90 transition-all duration-200">
              Book a Call
              <Image src={arrowR} alt="Continue" />
            </button>
            <Link href={"/"} className="underline font-[500]">
              Start Connecting
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
