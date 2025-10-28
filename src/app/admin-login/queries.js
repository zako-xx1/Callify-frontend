import { useMutation } from '@tanstack/react-query';

import { authService } from '@/services/authServices';
import useAuthStore from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { showErrorToast, showSuccessToast } from '@/app/(components)/Toaster';

export const useAdminLogin = () => {
    const router = useRouter()
    return useMutation({
        mutationFn: authService.adminLogin,
        onSuccess: (data) => {
            if (data?.success === false) {
                throw new Error(data?.message || "Invalid credentials");
            }
            router.push('/admin-dashboard-overview');
            localStorage.setItem('accessToken', data?.accessToken);
            useAuthStore.getState().setAuth({user:data?.user, token:data?.accessToken, authenticated: true});
            showSuccessToast("Login Successfully");

        },

        onError: (error, variables, context) => {
            showErrorToast(error.message)
        },
    });
};
