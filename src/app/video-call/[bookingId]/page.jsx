// 'use client'

// import React from 'react';
// import { useParams } from 'next/navigation';
// // import VideoCallComponent from '../components/VideoCallCmp';
// import dynamic from 'next/dynamic';
// const DynamicVideoCallComponent = dynamic(() => import('../components/VideoCallCmp'), {
//   ssr: false,
//   loading: () => (
//     <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
//       <div className="text-center max-w-md">
//         <div className="mb-6">
//           <div className="w-16 h-16 border-4 border-[#ED47FF] border-t-transparent rounded-full animate-spin mx-auto"></div>
//         </div>
//         <div className="text-white text-xl sm:text-2xl font-semibold mb-4">
//           Initializing video call...
//         </div>
//         <div className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
//           <p className="mb-2">
//             🎥 Setting up your video call environment
//           </p>
//           <p>
//             📱 Please allow camera and microphone access
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// });
// const VideoCallPage = () => {
//     const { bookingId } = useParams();
//     return (
//         <DynamicVideoCallComponent bookingId={bookingId} />
//     )
// }
// export default VideoCallPage;
'use client'

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { API_URL } from '@/lib/config';
import { showErrorToast } from '@/app/(components)/Toaster';
import dynamic from 'next/dynamic';
import { PageLoader } from '@/app/(components)/Loader';

const DynamicVideoCallComponent = dynamic(() => import('../components/VideoCallCmp'), {
    ssr: false,
    loading: () => (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <PageLoader />
        </div>
    )
});

const VideoCallPage = () => {
    const { bookingId } = useParams();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [bookingData, setBookingData] = useState(null);
    const [error, setError] = useState(null);
    const fetchBookingData = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem('accessToken');

            if (!token) {
                showErrorToast('Please login to join the call.');
                router.push('/signin');
                return;
            }

            const response = await axios.post(
                `${API_URL}/v1/bookings/join/${bookingId}`,
                {},
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (response.data.success) {
                const data = response.data.data;
                console.log("Booking API Response:", data);
                setBookingData(data);
            } else {
                throw new Error(response.data.message || 'Failed to fetch booking data');
            }
        } catch (error) {
            console.error('Error fetching booking data:', error);
            setError(error.message);
            showErrorToast('Failed to join call. Please try again.');
            // Don't navigate away immediately, let user see the error
            setTimeout(() => {
                router.push('/user-bookings');
            }, 3000);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (bookingId) {
            fetchBookingData();
        }
    }, [bookingId]);
    

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <PageLoader />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <div className="text-center max-w-md">
                    <div className="mb-6">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                            <span className="text-red-600 text-2xl">❌</span>
                        </div>
                    </div>
                    <div className="text-white text-xl sm:text-2xl font-semibold mb-4">
                        Unable to join call
                    </div>
                    <div className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                        <p className="mb-2">
                            {error}
                        </p>
                        <p>
                            Redirecting to your bookings...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (!bookingData || !bookingData.channelName) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <div className="text-center max-w-md">
                    <div className="text-white text-xl sm:text-2xl font-semibold mb-4">
                        Invalid booking data
                    </div>
                    <div className="text-gray-300 text-sm sm:text-base mb-6">
                        <p>Unable to get channel information for this booking.</p>
                    </div>
                </div>
            </div>
        );
    }
    
    // Only render VideoCallComponent when we have valid booking data
    return (
        <DynamicVideoCallComponent
            bookingId={bookingId}
            channelName={bookingData.channelName}
            bookingData={bookingData}
            token={bookingData.token}
            appId={bookingData.appID}
            uid={bookingData.uid}
            expireAt={bookingData.expireAt}

        />
    );
};

export default VideoCallPage;