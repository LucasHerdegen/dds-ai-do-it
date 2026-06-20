import { View, Image, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Typography } from '../../src/components/ui/Typography';
import { Button } from '../../src/components/ui/Button';
import { Gig } from '../../src/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Popup } from '../../src/components/ui/Popup';
import { useState } from 'react';
import { useGigDetalle } from '../../src/hooks/gigs/useGigDetalle';
import { useOpinionesGig } from '../../src/hooks/gigs/useOpinionesGig';

export default function GigDetalleScreen() {
  const { gig: gigString } = useLocalSearchParams();
  const router = useRouter();
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const { isDeleting, eliminarGig } = useGigDetalle();

  const gigParam = gigString as string | undefined;
  const gig: Gig | null = gigParam ? JSON.parse(gigParam) : null;

  const {
    opiniones,
    loading: loadingOpiniones,
    page,
    totalPages,
    loadMore
  } = useOpinionesGig(gig?.id || '');

  if (!gig) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <Typography variant="h3">No se pudo cargar el Gig</Typography>
        <Button onPress={() => router.back()} className="mt-4">Volver</Button>
      </View>
    );
  }

  const handleDelete = async () => {
    try {
      await eliminarGig(gig.id, () => {
        setShowDeletePopup(false);
      });
    } catch {
      setShowDeletePopup(false);
      try {
        Alert.alert('Error', 'Hubo un problema al eliminar el Gig');
      } catch {
        window.alert('Hubo un problema al eliminar el Gig');
      }
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: 'Detalle de Gig' }} />
      <ScrollView className="flex-1">
        {gig.multimedia && gig.multimedia.length > 0 ? (
          <Image 
            source={{ uri: gig.multimedia[0] }} 
            className="w-full h-64" 
            resizeMode="cover" 
          />
        ) : (
          <View className="w-full h-64 bg-surface items-center justify-center">
            <Typography variant="body" className="text-text-muted">Sin imagen disponible</Typography>
          </View>
        )}

        <View className="p-6">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center gap-3">
              <View className="bg-primary/10 px-3 py-1 rounded-full">
                <Typography variant="body" className="text-primary text-xs font-bold">
                  {gig.categoria.nombre}
                </Typography>
              </View>
              <View className='flex-row items-center'>
                <Typography variant='body' className='text-yellow-500 font-bold mr-1'>★</Typography>
                <Typography variant='body' className='text-text-muted font-bold'>
                  {gig.puntajePromedio > 0 ? gig.puntajePromedio.toFixed(1) : 'Nada por ahora'}
                </Typography>
              </View>
            </View>
            <Typography variant="body" className="text-text-muted text-sm">
              Publicado: {new Date(gig.fechaPublicacion).toLocaleDateString()}
            </Typography>
          </View>

          <Typography variant="h1" className="mb-4">{gig.nombre}</Typography>
          
          <Typography variant="body" className="text-text leading-relaxed mb-6">
            {gig.descripcion}
          </Typography>

          <View className="bg-surface p-4 rounded-xl border border-border mb-6">
            <Typography variant="h3" className="mb-4">Paquetes Disponibles</Typography>
            {gig.paquetes && gig.paquetes.length > 0 ? gig.paquetes.map((p, idx) => (
              <View key={idx} className="flex-row items-center justify-between mb-3 border-b border-border/50 pb-2">
                <View>
                  <Typography variant="body" className="text-text font-medium">{p.nombre}</Typography>
                  <Typography variant="body" className="text-text-muted text-xs">{p.diasEntrega} días de entrega</Typography>
                </View>
                <Typography variant="h2" className="text-primary">${p.precio}</Typography>
              </View>
            )) : (
              <View className="flex-row items-center justify-between">
                <Typography variant="body" className="text-text font-medium">Precio Base</Typography>
                <Typography variant="h2" className="text-primary">${gig.precioDesde}</Typography>
              </View>
            )}
          </View>

          <View className="flex-row gap-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onPress={() => router.push({ pathname: `/editar-gig/${gig.id}`, params: { id: gig.id, gig: gigString } } as any)}
            >
              Editar Gig
            </Button>
            <Button 
              className="flex-1 bg-red-500" 
              onPress={() => setShowDeletePopup(true)}
            >
              Eliminar
            </Button>
          </View>

          <Typography variant='h3' className='mt-8 mb-4 text-text'>Valoraciones del servicio</Typography>
          {opiniones.length === 0 && !loadingOpiniones && (
            <Typography variant='body' className='text-text-muted mb-6 italic'>
              Aún no hay valoraciones para este servicio.
            </Typography>
          )}

          {opiniones.map((op) => (
            <View key={op.id} className='bg-surface p-4 rounded-xl border border-border mb-4'>
              <View className='flex-row items-center justify-between mb-2'>
                <Typography variant='body' className='font-bold text-text'>{op.cliente.nombre}</Typography>
                <View className='flex-row items-center'>
                  <Typography variant='body' className='text-yellow-500 font-bold mr-1'>★</Typography>
                  <Typography variant='body' className='text-text-muted font-bold'>{op.puntuacion.toFixed(1)}</Typography>
                </View>
              </View>
              <Typography variant='body' className='text-text mb-2'>{op.detalle}</Typography>
              <Typography variant='body' className='text-text-muted text-xs'>
                {new Date(op.fechaCreacion).toLocaleDateString()}
              </Typography>
            </View>
          ))}

          {loadingOpiniones && (
            <View className='py-4 items-center'>
              <ActivityIndicator size="small" color="#2F5233" />
            </View>
          )}

          {page < totalPages && !loadingOpiniones && (
            <Button onPress={loadMore} variant="secondary" className="mb-6">
              Cargar más valoraciones
            </Button>
          )}
        </View>
      </ScrollView>

      <Popup
        isOpen={showDeletePopup}
        title="¿Eliminar Gig?"
        description="Esta acción no se puede deshacer. El servicio dejará de estar disponible para los clientes."
        onClose={() => !isDeleting && setShowDeletePopup(false)}
        buttons={[
          {
            text: 'Cancelar',
            variant: 'ghost',
            onPress: () => setShowDeletePopup(false)
          },
          {
            text: isDeleting ? 'Eliminando...' : 'Sí, eliminar',
            danger: true,
            onPress: handleDelete
          }
        ]}
      />
    </SafeAreaView>
  );
}
