import React from "react";
import { BsArrowRightCircleFill } from "react-icons/bs";



const CTABtn = ({text,bgColor,color,iconColor,type,disabled,padY,onClickFunc,classNames}) => {
  return (
    <button className={`bg-[${bgColor}] h-[52px]  px-[22px] py-[${padY}px] rounded-[10px] text-[18px] font-poppins leading-[120%] font-[400] text-[${color}] flex gap-2 justify-center items-center ${classNames}`} onClick={onClickFunc}>
      <div>
        {text}
      </div>
      <div className="">
        <BsArrowRightCircleFill size={24} color={iconColor}/>
      </div>
    </button>
  );
};

export default CTABtn;