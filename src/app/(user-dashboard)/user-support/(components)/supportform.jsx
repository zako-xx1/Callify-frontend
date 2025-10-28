'use client'
import { CTABtn } from '@/components'
import React, { useState } from 'react'
import { useAskQuery } from '../queries'
import { BsArrowRightCircleFill } from 'react-icons/bs'
import { ButtonLoader } from '@/app/(components)/Loader'

const Supportform = () => {
  const { mutate: myQuestion, isPending } = useAskQuery()
  const [message, setMessage] = useState('')
  const handleSupport = () => {
    if (message.trim()) {
      myQuestion({
        query: message
      });
      setMessage('')
    }
  }
  return (
    <div className="flex justify-center w-full ">
      <div className="bg-white rounded-xl w-full lg:mx-10 mx-5 my-10 shadow-lg p-6 mb-6 ">
        <h1 className='text-[30px] text-gray-500 mb-1'>Hello there</h1>
        <h1 className='text-[30px] text-black font-bold mb-6'>How can we help?</h1>
        <textarea
          value={message}
          placeholder="Submit your query"
          className="w-full h-[165px] border border-gray-300 rounded-[10px] px-3 py-2 focus:outline-none focus:ring focus:ring-indigo-100 resize-none shadow-md shadow-[#00000014] mb-8"
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={handleSupport} className='btnPrimary flex gap-2 items-center text-[#fff]'>
          Submit
          {isPending ? (<ButtonLoader />) : (
            <BsArrowRightCircleFill size={24} color={'#000'} />
          )}
        </button>
      </div>
    </div>
  )
}

export default Supportform