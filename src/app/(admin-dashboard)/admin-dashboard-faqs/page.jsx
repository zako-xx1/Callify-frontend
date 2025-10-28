'use client'
import React from 'react'
import FaqTable from './(components)/FaqTable'
import { useGetFaqs } from './queries'

const Page = () => {

  const { data, error, refetch, isLoading } = useGetFaqs()
  console.log(data?.data, "FAQsssss");
  
  return (
    <div className='mx-10 min-h-screen'>
      <div className='mb-10'>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">SUBMITTED FAQS</h1>
        <p className="text-gray-600 text-base">All user questions submitted via the support center.</p>  
      </div>
      <FaqTable faqs={data?.data} />
    </div>
  )
}

export default Page