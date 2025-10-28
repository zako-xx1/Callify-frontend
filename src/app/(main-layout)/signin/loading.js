import { SectionLoader } from '@/app/(components)/Loader'
import React from 'react'

export default function Loading() {
  return (
    <div className='text-white h-[300px]'>
      <SectionLoader/>
    </div>
  )
}
