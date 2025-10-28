import Link from 'next/link';
import React from 'react';

const page = () => {
    return (
        <div className='min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white flex items-center justify-center p-4'>
            <div className='max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100'>
                {/* Success Icon */}
                <div className='mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6'>
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                {/* Success Message */}
                <h1 className='text-2xl sm:text-3xl font-bold text-gray-800 mb-2'>
                    Payment Successful!
                </h1>
                
                <p className='text-gray-600 mb-8 text-sm sm:text-base'>
                    Your payment has been processed successfully. You will receive a confirmation email shortly.
                </p>

                {/* Action Buttons */}
                <div className='space-y-4'>
                    <Link 
                        href={'/'} 
                        className='w-full rounded-[10px] bg-[#ED47FF] hover:bg-[#E03AFF] text-white font-medium py-3 px-6  transition-colors duration-200 flex items-center justify-center gap-2'
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Back to Home
                    </Link>
                    
                    <Link 
                        href={'/user-bookings'} 
                        className='w-full rounded-[10px] bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6  transition-colors duration-200 flex items-center justify-center gap-2'
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        View Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default page;