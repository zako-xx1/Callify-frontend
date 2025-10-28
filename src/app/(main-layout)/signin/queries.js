import { useMutation } from '@tanstack/react-query';

import { authService } from '@/services/authServices';
import useAuthStore from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { showErrorToast, showSuccessToast } from '@/app/(components)/Toaster';

export const useLogin = () => {
    const router = useRouter()
    return useMutation({
        mutationFn: authService.login,
        onSuccess: (data) => {
            if (!data?.success) {
                console.log(data, "false data");
                showErrorToast(data?.message)
                return    
            }
            localStorage.setItem('accessToken', data?.accessToken);
            useAuthStore.getState().setAuth({ user: data?.user, token: data?.accessToken, authenticated: true });
            showSuccessToast("Login Successfully");
            router.push('/');
        },

        onError: (error, variables, context) => {
            showErrorToast(error.response?.data?.message)
        },
    });
};
