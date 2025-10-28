import Image from "next/image";

export const MarqueeContent = () => (
  <div className="flex items-center gap-8 px-8">
    <span className="text-[22px] font-[800] leading-[100%] text-[#ED47FF]" style={{ fontFamily: "Akira Expanded" }}>
      Connect & Grow
    </span>
    <Image src="/diamond2.svg" alt="img" width={60} height={60} />
    <span className="text-[22px] font-[800] leading-[100%] text-[#ED47FF]" style={{ fontFamily: "Akira Expanded" }}>
      1:1 Video Calls!
    </span>
    <Image src="/diamond.svg" alt="img" width={60} height={60} />
    <span className="text-[22px] font-[800] leading-[100%] text-[#ED47FF]" style={{ fontFamily: "Akira Expanded" }}>
      Book Now
    </span>
    <Image src="/diamond2.svg" alt="img" width={60} height={60} />
  </div>
)
