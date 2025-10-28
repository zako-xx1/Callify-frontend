'use client'

import useAuthStore from "@/store/authStore"
import { useSession } from "next-auth/react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

const SessionSync = () => {
    const { data: session } = useSession()
    const router = useRouter()
    const setAuth = useAuthStore(state => state.setAuth)
    useEffect(() => {
        if (session?.user && session?.accessToken) {
            setAuth(session?.user, session?.accessToken);
        }
    }, [router, setAuth, session])
    return null
}

export default SessionSync