  import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/authServices';
import useAuthStore from '@/store/authStore';

// Regular user signup
export const useSignup = (options = {}) => {
  const router = useRouter();
  const { setRegistrationPending } = useAuthStore();

  return useMutation({
    mutationFn: authService.signup,
    onSuccess: (data) => {
      // If there's immediate login after signup
      if (data.token && data.user) {
        useAuthStore.getState().setAuth(data.user, data.token);
        router.push('/dashboard');
        return;
      }

      // If email verification is required
      if (data.requiresVerification) {
        setRegistrationPending(true);
        router.push('/verify-email');
        return;
      }

      // Default redirect to login
      router.push('/signin?registered=true');
    },
    onError: (error) => {
      console.error('Signup error:', error);
      const errorMessage = error.response?.data?.message || 'Signup failed';
      return { error: errorMessage };
    },
    ...options
  });
};

// Creator signup (if different from regular signup)
export const useCreatorSignup = (options = {}) => {
  const router = useRouter();
  const { setRegistrationPending } = useAuthStore();

  return useMutation({
    mutationFn: authService.creatorSignup,
    onSuccess: (data) => {
      // If there's immediate login after signup
      if (data.token && data.user) {
        useAuthStore.getState().setAuth(data.user, data.token);
        router.push('/creator-dashboard');
        return;
      }

      // If account needs approval
      if (data.requiresApproval) {
        setRegistrationPending(true);
        router.push('/approval-pending');
        return;
      }

      // Default redirect to login
      router.push('/signin?registered=true');
    },
    onError: (error) => {
      console.error('Creator signup error:', error);
      const errorMessage = error.response?.data?.message || 'Signup failed';
      return { error: errorMessage };
    },
    ...options
  });
};