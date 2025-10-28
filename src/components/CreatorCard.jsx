import Image from "next/image";
import React from "react";

const CreatorCard = ({ name, imgUrl }) => {
  return (
    <div className=" flex justify-center items-center flex-col">
      <div className="flex justify-center items-center">
        <Image src={imgUrl} alt={name} width={500} height={500} />
      </div>
      <div className="mt-4 bg-primary1 w-[270px] py-3 rounded-md text-white text-center border-2 border-primary2">
        {name}
      </div>
    </div>
  );
};

export default CreatorCard;
