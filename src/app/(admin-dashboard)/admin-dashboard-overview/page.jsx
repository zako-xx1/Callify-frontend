'use client'
import React from 'react'
import Admindashboardtable from './(components)/Admindashboardtable'
import Adminquerytable from './(components)/Adminquerytable'
import { useGetRecentCreators } from './queries'

const Page = () => {
  const { data, error, refetch, isLoading } = useGetRecentCreators()
  console.log(data, "recent creatorsss");
  
  return (
    <div className='mx-10 min-h-screen'>
      <div className="">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">DASHBOARD OVERVIEW</h1>
        <p className="text-gray-600 text-base">A snapshot of platform activity and submissions.</p>
      </div>
      <div className='flex lg:flex-row min-h-screen  flex-col items-start gap-5 w-full'>
      <Admindashboardtable creatorsList={data?.creatorsList} />
      <Adminquerytable faqsList={data?.faqsList} />
      </div>
    </div>
  )
}

export default Page