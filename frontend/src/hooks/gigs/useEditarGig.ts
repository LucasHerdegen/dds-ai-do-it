import { useState, useEffect } from 'react';
import { GigsService } from '../../services/GigsService';
import { useAuthStore } from '../../store/useAuthStore';
import { Categoria, Gig } from '../../types';
import { useRouter } from 'expo-router';

export function useEditarGig(gig: Gig | null) {
  const { usuario } = useAuthStore();
  const router = useRouter();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    GigsService.getCategorias()
      .then(cats => {
        setCategorias(cats);
        setLoadingCats(false);
      })
      .catch(err => {
        console.error(err);
        setLoadingCats(false);
      });
  }, []);

  const actualizarGig = async (data: any, onSuccess?: () => void) => {
    if (!usuario?.id || !gig) return;
    try {
      setSubmitting(true);
      await GigsService.actualizarGig(gig.id, {
        nombre: data.nombre,
        descripcion: data.descripcion,
        categoriaId: data.categoriaId,
        multimedia: data.multimediaUrl ? [data.multimediaUrl] : [],
        paquetes: [
          {
            nombre: data.paqueteNombre,
            descripcion: data.paqueteDescripcion,
            precio: data.paquetePrecio,
            diasEntrega: data.paqueteDias
          }
        ]
      });
      if (onSuccess) {
        onSuccess();
      }
      router.replace('/mis-gigs');
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  return {
    categorias,
    loadingCats,
    submitting,
    actualizarGig
  };
}
