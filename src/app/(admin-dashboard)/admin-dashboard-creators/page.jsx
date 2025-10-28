'use client'
import React, { useState } from 'react'
import Ctable from './(components)/Ctable'
import { useGetCreators } from './queries'

const Page = () => {
  const [status, setStatus] = useState('pending')
  const { data, error, refetch, isLoading } = useGetCreators(status)
  const handleStatus = (stat) => {
    setStatus(stat)
  }
  return (
    <div className='mx-10 min-h-screen'>
      <div className="">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">CREATOR PROFILES</h1>
        <p className="text-gray-600 text-base">Manage all creators who have applied to join Callify.</p>
      </div>

      <Ctable refetch={refetch} creators={data?.data} status={status} handleStatus={handleStatus} />

    </div>
  )
}

export default Page