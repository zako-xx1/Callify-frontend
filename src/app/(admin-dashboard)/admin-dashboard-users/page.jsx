'use client'
import React, { useState } from 'react'
import Utable from './(components)/Utable'
import { useGetUsers } from './queries'
const Page = () => {
  const [status, setStatus] = useState('pending')
    const { data, error, refetch, isLoading } = useGetUsers(status)
    console.log(data, "data creators");
    const handleStatus = (stat) => {
      setStatus(stat)
    }
  return (
    <div className='mx-10 min-h-screen'>
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">USER PROFILES</h1>
        <p className="text-gray-600 text-base">View and manage registered CALLIFY users.</p>
      </div>
      <Utable users={data?.data} refetch={refetch} status={status} handleStatus={handleStatus}/>
    </div>
  )
}

export default Page