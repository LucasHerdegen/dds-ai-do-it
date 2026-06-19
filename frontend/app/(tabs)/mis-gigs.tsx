import { View, FlatList, ActivityIndicator, Image, Pressable } from 'react-native';
import { Typography } from '../../src/components/ui/Typography';
import { Button } from '../../src/components/ui/Button';
import { Gig } from '../../src/types';
import { useRouter } from 'expo-router';
import { useMisGigs } from '../../src/hooks/gigs/useMisGigs';

export default function MisGigsScreen() {
  const router = useRouter();
  const { gigs, loading, page, totalPages, fetchGigs } = useMisGigs();

  const renderItem = ({ item }: { item: Gig }) => (
    <Pressable 
      onPress={() => router.push({ pathname: `/mis-gigs/${item.id}`, params: { gig: JSON.stringify(item) } } as any)}
      className="flex-1 max-w-[50%] p-2"
    >
      <View className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
        {item.multimedia && item.multimedia.length > 0 ? (
          <Image source={{ uri: item.multimedia[0] }} className="w-full h-32" resizeMode="cover" />
        ) : (
          <View className="w-full h-32 bg-background items-center justify-center">
             <Typography variant="body" className="text-text-muted text-xs">Sin imagen</Typography>
          </View>
        )}
        <View className="p-3 flex-1 flex-col justify-between">
          <View>
            <Typography variant="h3" className="mb-1 text-sm" numberOfLines={1}>{item.nombre}</Typography>
            <Typography variant="body" className="text-text-muted text-xs mb-2" numberOfLines={2}>
              {item.descripcion}
            </Typography>
          </View>
          <View className="flex-row items-center justify-between mt-auto">
            <View className="bg-primary/10 px-2 py-1 rounded-full">
              <Typography variant="body" className="text-primary text-[10px] font-bold" numberOfLines={1}>
                {item.categoria.nombre}
              </Typography>
            </View>
            <Typography variant="h3" className="text-primary text-sm">
              ${item.precioDesde}
            </Typography>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View className="flex-1 bg-background">
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-surface">
        <Typography variant="h2" className="text-text m-0">Mis Gigs</Typography>
        <Button size="sm" onPress={() => router.push('/crear-gig' as any)}>
          Crear Gig
        </Button>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#10B981" />
        </View>
      ) : (
        <View className="flex-1">
          <FlatList
            data={gigs}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            numColumns={2}
            contentContainerStyle={{ padding: 16 }}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            ListEmptyComponent={
              <View className="flex-1 justify-center items-center py-12">
                <Typography variant="h3" className="text-text-muted mb-2 text-center">
                  Aún no tenés Gigs publicados
                </Typography>
                <Typography variant="body" className="text-text-muted text-center mb-6 max-w-xs">
                  Empezá a ofrecer tus servicios creando tu primer Gig para que los clientes puedan encontrarte.
                </Typography>
                <Button onPress={() => router.push('/crear-gig' as any)}>
                  Crear mi primer Gig
                </Button>
              </View>
            }
          />
          
          {totalPages > 1 && (
            <View className="flex-row items-center justify-between px-6 py-4 border-t border-surface bg-background">
              <Button 
                variant="outline" 
                size="sm" 
                onPress={() => fetchGigs(page - 1)}
                disabled={page <= 1}
              >
                Anterior
              </Button>
              <Typography variant="body" className="text-text-muted text-sm font-medium">
                Página {page} de {totalPages}
              </Typography>
              <Button 
                variant="outline" 
                size="sm" 
                onPress={() => fetchGigs(page + 1)}
                disabled={page >= totalPages}
              >
                Siguiente
              </Button>
            </View>
          )}
        </View>
      )}
    </View>
  );
}
