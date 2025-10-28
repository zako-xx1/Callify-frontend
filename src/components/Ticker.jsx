import Image from "next/image";

export default function Ticker() {
  return (
    <div className="w-full whitespace-nowrap relative bg-primary1 text-primary2 py-4 mb-4">
      <div className="flex justify-center items-center gap-6 animate-ticker">
        <Image src={"/ticker/vec2.png"} alt="img" width={50} height={50} />
        <span className=" text-3xl font-bold">BOOK NOW</span>
        <Image src={"/ticker/vec1.png"} alt="img" width={50} height={50} />
        <span className=" text-3xl font-bold">CONNECT & GROW</span>
        <Image src={"/ticker/vec2.png"} alt="img" width={50} height={50} />
        <span className=" text-3xl font-bold">1:1 VIDEO CALLS!</span>
        <Image src={"/ticker/vec1.png"} alt="img" width={50} height={50} />
        <span className=" text-3xl font-bold">JOIN NOW</span>
        <Image src={"/ticker/vec2.png"} alt="img" width={50} height={50} />
      </div>
    </div>
  );
}
