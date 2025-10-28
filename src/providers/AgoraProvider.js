'use client'

import AgoraRTC, { AgoraRTCProvider, useRTCClient } from 'agora-rtc-react'
import React from 'react'

const AgoraProvider = ({ children }) => {
    const client = useRTCClient(AgoraRTC.createClient({ codec: "vp8", mode: "rtc" }));
    return (
        <AgoraRTCProvider client={client}>
            {children}
        </AgoraRTCProvider>
    )
}

export default AgoraProvider