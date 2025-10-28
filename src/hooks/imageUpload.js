import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';
import { uploadServices } from '@/services/uploadServices';

export const useUploadImage = () => {
  const router = useRouter();
  const { setRegistrationPending } = useAuthStore();

  return useMutation({
    mutationFn: uploadServices.imageUpload,
  });
};