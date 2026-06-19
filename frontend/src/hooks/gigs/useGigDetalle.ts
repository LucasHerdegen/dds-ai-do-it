import { useState } from 'react';
import { GigsService } from '../../services/GigsService';
import { useRouter } from 'expo-router';

export function useGigDetalle() {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const eliminarGig = async (id: string, onSuccess?: () => void) => {
    try {
      setIsDeleting(true);
      await GigsService.eliminarGig(id);
      if (onSuccess) {
        onSuccess();
      }
      router.replace('/mis-gigs');
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    isDeleting,
    eliminarGig
  };
}
