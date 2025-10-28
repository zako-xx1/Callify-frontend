import React from 'react'
import Cards from './Card'
import { CTABtn } from '@/components'
import Link from 'next/link'

const Creatorssection = ({ heading, para, data }) => {
  return (
    <section className="text-black ">
      <div className="container   px-0 lg:px-20 py-8 lg:mx-auto max-w-[1440px]">
        <div className="flex flex-col text-center w-full mb-5">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-extrabold font-akira expanded title-font mb-2">
            {heading}
          </h1>
          <p className=" mx-auto text-wrap  text-base">
            {para}
          </p>
        </div>
        <Cards data={data} widthprop="w-[300px]" heightprop="h-[416px]" imagewidth="w-[280px]" imageheight="h-[308px]" contentwidth="w-[280px]" contentheight="h-[88px]" gapprop="gap-x-[10px]" />


        <div className="flex flex-col sm:flex-row justify-center px-4 py-4 items-center gap-4">
        <Link href={'/explore-creator'}> <CTABtn text="Book Now" bgColor="#ED47FF" border="border-none" color="primary1" btnimage={"/arrowbtn.svg"} /></Link> 
          <Link href="/" className="underline text-center">
            Load More
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Creatorssection