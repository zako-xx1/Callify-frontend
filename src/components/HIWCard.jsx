"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { CTABtn } from ".";

export default function ExpertCard({
  number,
  heading,
  subHeading,
  browse,
  imgUrl,
}) {
  return (
    // card
    <div className="relative h-[464px] mt-[50px] w-[370px] rounded-tr-[86px] rounded-bl-[30px] bg-[#040404]">
      <div className="mt-[29.03px] ml-[32px]">

        <p className="w-[34px] h-[36px] text-[20px] font-[500] rounded-[3.53px]  bg-white flex items-center justify-center">{number}</p>
        <h5 className="text-[24px] text-white mt-[24px]">
          {heading}
        </h5>
        <p className="text-[16px] text-white w-[254px] mt-[18px] font-[400]">{subHeading}</p>
      </div>
      <div className={`flex  ${number == 1 ? 'justify-end' : 'justify-center'}`} >
        <img src={imgUrl} alt="" className="absolute bottom-0" />
        {/* <Image
          src={imgUrl}
          className="absolute bottom-0 w-auto max-w-[85%] h-auto max-h-[90%] object-contain"
          width={280}
          height={300}
          alt="Card image"
        /> */}
      </div>
    </div>
    // <div className="relative mt-[20px] w-full max-w-[500px] h-[464px] overflow-hidden rounded-se-[56px] rounded-es-[32px] p-[2px]">
    //   <div className="relative h-full w-full overflow-hidden rounded-se-[56px] rounded-es-[32px] bg-black p-6 pb-0">
    //     {/* Purple blob in top right */}
    //     {number != 2 && (
    //       <>
    //         <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary2/20 z-20"></div>
    //         <div
    //           className={`absolute ${
    //             number == 1 ? "left-[280px] top-10" : "left-64 top-10"
    //           }  z-10`}
    //         >
    //           <Image
    //             src={
    //               number == 1
    //                 ? "/hiw_images/vector1.png"
    //                 : "/hiw_images/vector2.png"
    //             }
    //             alt="Vector"
    //             width={number == 1 ? 35 : 65}
    //             height={number == 1 ? 35 : 65}
    //           />
    //         </div>
    //       </>
    //     )}

    //     {/* Number indicator */}
    //     <div className="relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white text-2xl font-bold text-black">
    //       {number}
    //     </div>

    //     {/* Heading */}
    //     <h2 className="relative z-10 mb-2 text-2xl font-normal text-white">
    //       {heading}
    //     </h2>

    //     {/* Subheading */}
    //     <p className="relative z-10 mb-8 text-base font-light text-white">
    //       {subHeading}
    //     </p>

    //     {/* Expert cards - stacked with offset */}
    //     {browse && (
    //       <div className="relative mt-8">
    //         {/* Third card (bottom) */}
    //         <div className="absolute left-8 top-36 z-30 w-full max-w-[520px] overflow-hidden rounded-sm bg-white p-3">
    //           <div className="flex items-center gap-4">
    //             <div className="h-20 w-20 overflow-hidden rounded-sm">
    //               <Image
    //                 src="/hiw_images/card1_3.png"
    //                 alt="Expert"
    //                 width={83}
    //                 height={86}
    //                 className="h-full w-full object-cover bg-yellow-400"
    //               />
    //             </div>
    //             <div className="flex-1">
    //               <div className="mb-1 flex items-center justify-between">
    //                 <h3 className="text-xl font-semibold">Lorem Ipsum</h3>
    //                 <div className="flex items-center gap-1">
    //                   <Star className="h-5 w-5 fill-primary2 text-primary2" />
    //                   <span className="text-xl font-medium text-primary2">
    //                     4.2
    //                   </span>
    //                 </div>
    //               </div>
    //               <p className="text-gray-700 text-xs">
    //                 Lorem Ipsum is simply dummy text of the printing and
    //                 typesetting industry. Lorem Ipsum has been the dummy text.
    //               </p>
    //             </div>
    //           </div>
    //         </div>

    //         {/* Second card (middle) */}
    //         <div className="absolute left-4 top-[72px] z-20 w-full max-w-[520px] overflow-hidden rounded-sm bg-white p-3">
    //           <div className="flex items-center gap-4">
    //             <div className="h-20 w-20 overflow-hidden rounded-sm">
    //               <Image
    //                 src="/hiw_images/card1_2.png"
    //                 alt="Expert"
    //                 width={83}
    //                 height={86}
    //                 className="h-full w-full object-cover bg-red-500"
    //               />
    //             </div>
    //             <div className="flex-1">
    //               <div className="mb-1 flex items-center justify-between">
    //                 <h3 className="text-xl font-semibold">Lorem Ipsum</h3>
    //                 <div className="flex items-center gap-1">
    //                   <Star className="h-5 w-5 fill-fuchsia-400 text-fuchsia-400" />
    //                   <span className="text-xl font-medium text-fuchsia-400">
    //                     4.9
    //                   </span>
    //                 </div>
    //               </div>
    //               <p className="text-gray-700 text-xs">
    //                 Lorem Ipsum is simply dummy text of the printing and
    //                 typesetting industry.
    //               </p>
    //             </div>
    //           </div>
    //         </div>

    //         {/* First card (top) */}
    //         <div className="relative z-10 w-full max-w-[520px] overflow-hidden rounded-sm bg-white p-3">
    //           <div className="flex items-center gap-4">
    //             <div className="h-20 w-20 overflow-hidden rounded-sm">
    //               <Image
    //                 src="/hiw_images/card1_1.png"
    //                 alt="Expert"
    //                 width={83}
    //                 height={86}
    //                 className="h-full w-full object-cover bg-blue-500"
    //               />
    //             </div>
    //             <div className="flex-1">
    //               <div className="mb-1 flex items-center justify-between">
    //                 <h3 className="text-base font-semibold">Lorem Ipsum</h3>
    //                 <div className="flex items-center gap-1">
    //                   <Star className="h-5 w-5 fill-fuchsia-400 text-fuchsia-400" />
    //                   <span className="text-sm font-light text-fuchsia-400">
    //                     4.9
    //                   </span>
    //                 </div>
    //               </div>
    //               <p className="text-gray-700 text-xs">
    //                 Lorem Ipsum is simply dummy text of the printing and
    //                 typesetting industry.
    //               </p>
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     )}

    //     {imgUrl &&
    //       (number == 2 ? (
    //         <div>
    //           <Image src={imgUrl} alt="Img" width={400} height={400} />
    //         </div>
    //       ) : (
    //         <div className="flex relative">
    //           <div className="absolute top-0 left-0 z-10">
    //             <Image src={imgUrl} alt="Img" width={500} height={500} />
    //           </div>
    //           <div className="absolute top-0 left-4 z-20">
    //             <Image src={imgUrl} alt="Img" width={500} height={500} />
    //           </div>
    //           <div className="absolute top-0 left-8 z-30">
    //             <Image src={imgUrl} alt="Img" width={500} height={500} />
    //           </div>
    //         </div>
    //       ))}
    //   </div>
    // </div>
  );
}
