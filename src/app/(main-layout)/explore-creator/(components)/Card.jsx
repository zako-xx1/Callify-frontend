'use client'
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useAuthStore from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { showErrorToast } from '@/app/(components)/Toaster';
const Cards = ({ gapprop, widthprop, heightprop, imagewidth, imageheight, contentwidth, contentheight, data }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  console.log("Authentication is", isAuthenticated);
  const router = useRouter();

  const handleCards = (id) => {
  if (!isAuthenticated) {
    showErrorToast('Please login first to view creator details')
    return;
  }
  router.push(`/explore-creator/${id}`);
};
  return (
    <div className={`w-full max-w-[1280px] flex flex-wrap justify-center gap-y-[10px] py-8 ${gapprop}`}>
      {data?.data?.map((card, index) => (
        <div
          // href={`/explore-creator/${card._id}`}
          onClick={() => handleCards(card._id)}
          key={index}
          className={`p-2  rounded-[7px] border border-purple-100 ${widthprop} ${heightprop}  cursor-pointer hover:border-purple-300 transition-colors`}
        >
          <div className="rounded-[7px] overflow-hidden shadow-md hover:shadow-lg transition bg-white h-full">
            <div className={`relative ${imagewidth} ${imageheight}`}>
              <Image
                src={card.profilePicture || '/placeholder.svg'}
                alt={card.name || 'Creator'}
                fill
                className="object-cover"
              />
            </div>

            {/* Content below image */}
            <div className={`p-3 bg-black rounded-b-[10px] ${contentwidth} ${contentheight}`}>
              <p className='text-white  text-[18px]'>{card.name}</p>
              <div className='flex items-center justify-between mt-2'>
                <p className='text-white text-[14px] font-light'>{card.category}</p>
                <p className='text-white text-[20px]'>{card?.creatorRates[0]?.price}$</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;