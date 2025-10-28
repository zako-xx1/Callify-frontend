import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { showErrorToast, showSuccessToast } from '@/app/(components)/Toaster';
import { userServices } from '@/services/userServices';

// Regular user signup
export const useContactUs = () => {
  const router = useRouter();
  return useMutation({
    mutationFn: userServices.createContact,
    onSuccess: (data) => {
          // Handle failure case first
          if (data?.success === false) {
            showErrorToast(data?.message || 'Something went wrong');
            return;
          }
    
          // Handle success case
          if (data?.success === true) {
            showSuccessToast(data?.message || 'Message send Successfully.');
            router.push('/');
          }
        },
        // onError: (error) => {
        //   console.log("Creator Signup Error:", error);
    
        //   // Better error message handling
        //   let errorMessage = 'Creator signup failed. Please try again.';
    
        //   if (error?.response?.data?.message) {
        //     errorMessage = error.response.data.message;
        //   } else if (error?.message) {
        //     errorMessage = error.message;
        //   }
    
        //   showErrorToast(errorMessage);
        // },
  });
};