import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authServices';
import useAuthStore from '@/store/authStore';
import { showErrorToast, showSuccessToast } from '@/app/(components)/Toaster';

// Regular user signup
export const useSignup = (options = {}) => {
  const router = useRouter();
  const { setRegistrationPending } = useAuthStore();

  return useMutation({
    mutationFn: authService.signup,
    onSuccess: (data) => {
      // If there's immediate login after signup
      if (data?.success === false) {
        console.log("Failed SignUp", data);

        showErrorToast(data?.message)
        throw new Error(data?.message);
      }
      showSuccessToast(data?.message);
      router.push('/signin');
    },
    onError: (error) => {
      showErrorToast(error?.response?.data?.message)
    },
    //   // If email verification is required
    //   if (data.requiresVerification) {
    //     setRegistrationPending(true);
    //     router.push('/verify-email');
    //     return;
    //   }

    //   // Default redirect to login
    //   router.push('/signin?registered=true');
    // },
    // onError: (error) => {
    //   console.error('Signup error:', error);
    //   const errorMessage = error.response?.data?.message || 'Signup failed';
    //   return { error: errorMessage };
    // },
  });
};

export const useSendOtp = (options = {}) => {
  return useMutation({
    mutationFn: authService.sendOtp,
    onSuccess: (data) => {
      // If there's immediate login after signup
      if (data?.success === false) {
        showErrorToast(data?.message)
        throw new Error(data?.message);
      }
    },
    onError: (error) => {
      showErrorToast(error?.response?.data?.message)
    },
    //   // If email verification is required
    //   if (data.requiresVerification) {
    //     setRegistrationPending(true);
    //     router.push('/verify-email');
    //     return;
    //   }

    //   // Default redirect to login
    //   router.push('/signin?registered=true');
    // },
    // onError: (error) => {
    //   console.error('Signup error:', error);
    //   const errorMessage = error.response?.data?.message || 'Signup failed';
    //   return { error: errorMessage };
    // },
  });
};
export const useVerifyOtp = (options = {}) => {
  return useMutation({
    mutationFn: authService.verifyOtp,
    onSuccess: (data) => {
      // If there's immediate login after signup
      if (data?.success === false) {
        showErrorToast(data?.message)
        throw new Error(data?.message);
      }
    },
    onError: (error) => {
      showErrorToast(error?.response?.data?.message)
    },
    //   // If email verification is required
    //   if (data.requiresVerification) {
    //     setRegistrationPending(true);
    //     router.push('/verify-email');
    //     return;
    //   }

    //   // Default redirect to login
    //   router.push('/signin?registered=true');
    // },
    // onError: (error) => {
    //   console.error('Signup error:', error);
    //   const errorMessage = error.response?.data?.message || 'Signup failed';
    //   return { error: errorMessage };
    // },
  });
};

// Creator signup (if different from regular signup)
export const useCreatorSignup = (options = {}) => {
  const router = useRouter();
  const { setRegistrationPending } = useAuthStore();

  return useMutation({
    mutationFn: authService.creatorSignup,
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
    ...options
  });
};