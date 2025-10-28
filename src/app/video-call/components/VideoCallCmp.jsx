'use client'

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { showErrorToast, showSuccessToast } from '@/app/(components)/Toaster';
import { LocalVideoTrack, RemoteUser, useJoin, useLocalCameraTrack, useLocalMicrophoneTrack, usePublish, useRemoteAudioTracks, useRemoteUsers } from 'agora-rtc-react';
import { PageLoader } from '@/app/(components)/Loader';

const VideoCallComponent = ({ bookingId, channelName, bookingData, uid, token, appId, expireAt }) => {

    const router = useRouter();

    const [isJoined, setIsJoined] = useState(false);
    const [callDuration, setCallDuration] = useState(0);
    const [callStartTime, setCallStartTime] = useState(null);

    const { isLoading: isLoadingMic, localMicrophoneTrack } = useLocalMicrophoneTrack();
    const { isLoading: isLoadingCam, localCameraTrack } = useLocalCameraTrack();
    const remoteUsers = useRemoteUsers();
    console.log(localCameraTrack, "Camera Track here");
    console.log(localMicrophoneTrack, "Microphone track here");
    
    usePublish([localMicrophoneTrack, localCameraTrack]);
    const {
        data: joinData,
        loading: joinLoading,
        error: joinError
    } = useJoin({
        appid: appId,
        channel: channelName,
        uid: uid,
        token: token,
        privilegeExpiredTs: expireAt
    });

    const { audioTracks } = useRemoteAudioTracks(remoteUsers);
    audioTracks.map((track) => track.play());
    const deviceLoading = isLoadingMic || isLoadingCam;

    useEffect(() => {
        return () => {
            const cleanup = () => {
            console.log('Page unload cleanup...');
            if (localCameraTrack) {
                localCameraTrack.stop();
                localCameraTrack.close();
            }
            if (localMicrophoneTrack) {
                localMicrophoneTrack.stop();
                localMicrophoneTrack.close();
            }
        };
            // Stop and close local camera track
            if (localCameraTrack) {
                localCameraTrack.stop();
                localCameraTrack.close();
            }
            
            // Stop and close local microphone track
            if (localMicrophoneTrack) {
                localMicrophoneTrack.stop();
                localMicrophoneTrack.close();
            }
        };
    }, []); // Empty dependency array - only runs on mount/unmount

    // Separate effect for audio tracks cleanup
    useEffect(() => {
        return () => {
            // Only clean up the previous audio tracks when new ones come in
            audioTracks.forEach((track) => {
                track.stop();
            });
        };
    }, [audioTracks]);
    
    useEffect(() => {
        if (joinData) {
            showSuccessToast(`Successfully joined the call! Channel: ${channelName}`);
            setIsJoined(true);
        }
    }, [joinData, channelName]);

    useEffect(() => {
        if (joinError) {
            console.error('Join error:', joinError);
            showErrorToast('Failed to join video call');
        }
    }, [joinError]);

    

    if (deviceLoading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <PageLoader />
            </div>
        );
    }

    if (joinLoading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
                <div className="text-center max-w-md">
                    <div className="mb-6">
                        <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    </div>
                    <div className="text-white text-xl sm:text-2xl font-semibold mb-4">
                        Connecting to channel: {channelName}
                    </div>
                    <div className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed">
                        <p className="mb-2">
                            🔗 Establishing connection...
                        </p>
                        <p className="text-xs">
                            Booking ID: {bookingId}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const handleEndCall = () => {
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col">
            {/* Header */}
            <div className="bg-gray-800 p-4 flex justify-between items-center">
                <div className="text-white">
                    <h1 className="text-xl font-semibold">Video Call</h1>
                </div>
                <button
                    onClick={handleEndCall}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    End Call
                </button>
            </div>

            {/* Video Container */}
            <div className="flex-1 flex lg:flex-row flex-col p-4 gap-4">
                {/* Remote Video Area */}
                <div className="flex-1 bg-gray-800 rounded-lg overflow-hidden">
                    {remoteUsers.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 w-full h-full p-4">
                            {remoteUsers.map((user) => (
                                <div key={user.uid} className="relative bg-gray-700 rounded-lg overflow-hidden aspect-video">
                                    <RemoteUser
                                        user={user}
                                        className="w-full h-full object-cover"
                                        style={{ width: '100%', height: '100%' }}
                                    />
                                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                                        User: {user.uid}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-white text-center">
                            <div>
                                <div className="text-6xl mb-4">👤</div>
                                <p>Waiting for other participants...</p>

                                <p className="text-xs text-gray-500 mt-1">Status: {isJoined ? 'Connected' : 'Connecting...'}</p>
                                {bookingData && (
                                    <div className="text-xs text-gray-500 mt-2">
                                        <p>Creator: {bookingData.creatorName || 'Loading...'}</p>
                                        <p>Duration: {bookingData.duration || 'N/A'} minutes</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Local Video Sidebar */}
                <div className="lg:!w-[320px] bg-gray-700 p-4 rounded-lg">
                    <div className="bg-gray-600 rounded-lg overflow-hidden aspect-video mb-4">
                        <LocalVideoTrack
                            track={localCameraTrack}
                            play={true}
                            className="w-full h-full object-cover"
                            style={{ width: '100%', height: '100%' }}
                        />
                        {/* {audioTracks.map(track => (
                            <RemoteAudioTrack key={track.getUserId()} play track={track} />
                        ))} */}
                    </div>

                    <div className="text-white text-center mb-4">
                        <p className="text-sm">You</p>
                        <p className="text-xs text-gray-400">
                            {isJoined ? 'Connected' : 'Connecting...'}
                        </p>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center space-x-4">
                        <button
                            onClick={() => {
                                if (localMicrophoneTrack) {
                                    localMicrophoneTrack.setEnabled(!localMicrophoneTrack.enabled);
                                }
                            }}
                            className={`p-3 rounded-full ${localMicrophoneTrack?.enabled ? 'bg-gray-600' : 'bg-red-600'
                                } text-white hover:opacity-80 transition-opacity`}
                        >
                            {!localMicrophoneTrack 
  ? '❌ No Mic' 
  : localMicrophoneTrack.enabled && !localMicrophoneTrack.muted
    ? '🎤'     // on + unmuted
    : '🎤🚫'   // muted ya disabled
}
                        </button>

                        <button
                            onClick={() => {
                                if (localCameraTrack) {
                                    localCameraTrack.setEnabled(!localCameraTrack.enabled);
                                }
                            }}
                            className={`p-3 rounded-full ${localCameraTrack?.enabled ? 'bg-gray-600' : 'bg-red-600'
                                } text-white hover:opacity-80 transition-opacity`}
                        >
                            {localCameraTrack?.enabled ? '📹' : '📹❌'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default VideoCallComponent;

