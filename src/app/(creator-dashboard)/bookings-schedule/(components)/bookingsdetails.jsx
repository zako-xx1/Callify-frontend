
'use client'

import { useGetMyBookings } from '@/app/(user-dashboard)/user-bookings/queries';
import { formatBookingDate } from '@/lib/formatBookingDate';
import { formatSingleTime } from '@/lib/formatTime';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'





const Bookingsdetails = () => {

  const [activeTab, setActiveTab] = useState('Upcoming');
  const tabs = ['Upcoming', 'Completed'];
  const router = useRouter()

  const { data, error, refetch, isLoading } = useGetMyBookings({ status: activeTab })
  // const handleActiveTab = (tab) => {
  //   setActiveTab(tab)
  // }
  if (isLoading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen text-red-500">Error loading bookings</div>;

  const handleJoinCall = (bookingId) => {
    router.push(`/video-call/${bookingId}`);
  };

  return (
    <>
      <div className="w-full bg-white p-[15px]">
        <button className='border-2 rounded-[10px] items-center mb-5 border-black text-black w-[79px] h-[48px] flex justify-center'>1:1 Call</button>
        <div className=" w-full h-[700px]  flex justify-center">
          <div className="overflow-x-auto shadow-md shadow-gray-300 rounded-[30px] bg-white p-6" >
            <div className="mb-6 border-b-[4px] border-gray-200 flex w-full flex-col">
              <div className="flex w-fit relative">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2 text-center font-semibold transition-colors duration-200 relative
                  ${activeTab === tab ? 'text-black' : 'text-gray-400'}`}
                    style={{ border: 'none', background: 'none' }}
                  >
                    {tab}
                    <span
                      className={`block absolute left-0 right-0 -bottom-[4px] h-1 rounded-t-full transition-all duration-200
                    ${activeTab === tab ? 'bg-[#ED47FF]' : 'bg-transparent'}`}
                      style={{ width: '100%' }}
                    ></span>
                  </button>
                ))}
              </div>
            </div>

            {(() => {

              return (

                <div className="flex flex-wrap gap-6">
                  {data?.data?.map((b, i) => {
                    const startTime = formatSingleTime(b.startTime)
                    const endTime = formatSingleTime(b.endTime)
                    const bookingDate = formatBookingDate(b.startTime)
                    const allowToJoin = b?.allowToJoin
                    console.log(b, "creator data");
                    const isCompletedTab = activeTab === 'Completed';
                    const buttonLabel = isCompletedTab ? 'Completed' : b.button;
                    const buttonClass = isCompletedTab
                      ? 'bg-[#A6E7D8] hover:bg-green-600 text-[#040404]'
                      : `${b.button === 'Upcoming' ? 'bg-[#00AC4F] hover:bg-green-600' : 'bg-[#ED47FF] hover:bg-[#c13bcc]'} text-white`;
                    return (
                      <div key={i} className='border-2 border-[#ED47FF80] rounded-[10px] p-4 mb-4' style={{ width: '487px', minWidth: '320px' }}>
                        <div className="grid grid-cols-3 gap-x-2 w-full h-[122px] mb-[-40px]">
                          <div className="flex flex-col items-start">
                            <span className="font-semibold text-[10px] text-gray-500">User Name</span>
                            <span className="font-bold text-[16px] text-gray-800 mt-1">{b?.userId?.name}</span>
                          </div>
                          <div className="flex flex-col items-start">
                            <span className="font-semibold text-[10px] text-gray-500">Purpose</span>
                            <span className="text-[16px] font-bold text-gray-700 mt-1">{b.purpose}</span>
                          </div>
                          <div className="flex flex-col items-start">
                            <span className="font-semibold text-[10px] text-gray-500">Booking Time</span>
                            <span className="text-[16px] font-bold text-gray-700 mt-1">{startTime} to {endTime}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-x-2 w-full items-end">
                          <div className="flex flex-col items-start">
                            <span className="font-semibold text-[10px] text-gray-500">Call Duration</span>
                            <span className="text-[16px] font-bold text-gray-700 mt-1">{b.durationMinutes}</span>
                          </div>
                          <div className="flex flex-col items-start">
                            <span className="font-semibold text-[10px] text-gray-500">Booking Date</span>
                            <span className="text-[16px] font-bold text-gray-700 mt-1">{bookingDate}</span>
                          </div>
                          <div className="flex flex-col items-start">
                            {allowToJoin && (
                              <button
                                onClick={() => handleJoinCall(b?._id)}
                                className={`px-3 py-1 rounded text-xs font-semibold w-[97px] h-[29px] ${buttonClass}`}
                              >
                                Join
                              </button>
                            )}
                            {!allowToJoin && (
                              <button
                                className={`px-3 py-1 rounded text-xs font-semibold w-[97px] h-[29px] ${buttonClass}`}
                              >
                                Upcoming
                              </button>
                            )}
                            {allowToJoin && activeTab == 'Completed' && (
                              <button
                                className={`px-3 py-1 rounded text-xs font-semibold w-[97px] h-[29px] ${buttonClass}`}
                              >
                                Completed
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}

          </div>
        </div>
      </div>

    </>
  );
}

export default Bookingsdetails;