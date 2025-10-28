'use client'
import React from 'react'
import ContactTable from './(components)/ContactTable'
import { useGetContact } from './queries'
const Page = () => {
const { data, error, refetch, isLoading } = useGetContact()


  return (
    <div className='mx-10 min-h-screen'>
      <div className='mb-10'>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">CONTACT FORM SUBMISSIONS</h1>
        <p className="text-gray-600 text-base">All user questions submitted via the support center.</p>
      </div>
      <ContactTable contact={data}/>
    </div>
  )
}

export default Page