import Image from 'next/image'
import React from 'react'
import Marquee from 'react-fast-marquee'
import mIcon1 from "../../public/creator-detail/mIcon1.svg";
import mIcon2 from "../../public/creator-detail/mIcon2.svg";
const Marqueing = () => {
    const marqueeData = [
        { text: "1:1 Video Calls!", image: mIcon1 },
        { text: "Book Now", image: mIcon2 },
        { text: "Connect & Grow", image: mIcon1 },
        { text: "Join Now", image: mIcon2 },
        { text: "Connect & Grow", image: mIcon1 },
        { text: "Content Creation", image: mIcon2 },
        { text: "1:1 Video Calls!", image: mIcon1 },
        { text: "Book Now", image: mIcon2 },
        { text: "Connect & Grow", image: mIcon1 },
        { text: "Join Now", image: mIcon2 },
        { text: "Connect & Grow", image: mIcon1 },
        { text: "Content Creation", image: mIcon2 },
    ]
    return (
        <Marquee className="gap-4 flex bg-[#040404] h-[94px]">
            {marqueeData.map((item, index) => (
                <div className='flex text-[#ED47FF] items-center  justify-center ' key={index}>
                    <h4 className='text-[22px] font-clash font-[800] mx-8 '>{item.text}</h4>
                    <Image src={item.image} width={60} height={60} alt='flash ' />
                </div>
            ))}
        </Marquee>
    )
}

export default Marqueing