import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authServices';
import useAuthStore from '@/store/authStore';
import { showErrorToast, showSuccessToast } from '@/app/(components)/Toaster';

// Regular user signup
export const useCreatorSignUp = () => {
  const router = useRouter();
  const { setRegistrationPending } = useAuthStore();

  return useMutation({
    mutationFn: authService.creator,
    onSuccess: (data) => {
          console.log("Creator Signup Success Data:", data);
    
          // Handle failure case first
          if (data?.success === false) {
            console.log("Failed Creator SignUp", data);
            showErrorToast(data?.message || 'Creator signup failed');
            return;
          }
    
          // Handle success case
          if (data?.success === true) {
            showSuccessToast(data?.message || 'Creator account created successfully!');
            router.push('/');
          } else {
            // If no success flag, assume success if we got here
            showSuccessToast('Creator account created successfully!');
            router.push('/');
          }
        },
        onError: (error) => {
          console.log("Creator Signup Error:", error);
    
          // Better error message handling
          let errorMessage = 'Creator signup failed. Please try again.';
    
          if (error?.response?.data?.message) {
            errorMessage = error.response.data.message;
          } else if (error?.message) {
            errorMessage = error.message;
          }
    
          showErrorToast(errorMessage);
        },
  });
};