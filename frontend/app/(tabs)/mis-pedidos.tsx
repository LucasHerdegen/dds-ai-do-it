import { View, ScrollView, ActivityIndicator, Pressable, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Typography } from '../../src/components/ui/Typography';
import { Pagination } from '../../src/components/ui/Pagination';
import { useMisPedidos } from '../../src/hooks/pedidos/useMisPedidos';
import Colors from '../../src/constants/Colors';
import { useAuthStore } from '../../src/store/useAuthStore';

const getEstadoConfig = (estado: string) => {
  switch (estado) {
    case 'PENDIENTE':
      return { color: 'text-yellow-500', bg: 'bg-yellow-500/10', label: 'Pendiente' };
    case 'CONFIRMADO':
      return { color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'Confirmado' };
    case 'EN_REVISION':
      return { color: 'text-purple-500', bg: 'bg-purple-500/10', label: 'En Revisión' };
    case 'ENTREGADO':
      return { color: 'text-green-500', bg: 'bg-green-500/10', label: 'Entregado' };
    case 'CANCELADO':
      return { color: 'text-red-500', bg: 'bg-red-500/10', label: 'Cancelado' };
    default:
      return { color: 'text-gray-500', bg: 'bg-gray-500/10', label: estado };
  }
};

export default function MisPedidosScreen() {
  const { pedidos, loading, filtroEstado, setFiltroEstado, page, totalPages, fetchPedidos } = useMisPedidos();
  const router = useRouter();
  const usuario = useAuthStore(state => state.usuario);

  const tabs = [
    { value: null, label: 'Todos' },
    { value: 'PENDIENTE', label: 'Pendientes' },
    { value: 'CONFIRMADO', label: 'Confirmados' },
    { value: 'EN_REVISION', label: 'En Revisión' },
    { value: 'ENTREGADO', label: 'Entregados' },
    { value: 'CANCELADO', label: 'Cancelados' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="px-6 py-4 border-b border-border/50 bg-surface">
        <Typography variant="h1" className="mb-1">Mis Pedidos</Typography>
        <Typography variant="body" className="text-text-muted">
          {usuario?.rol === 'freelancer' ? 'Gestioná los pedidos de tus clientes.' : 'Visualizá y gestioná tus compras.'}
        </Typography>
      </View>

      <View className="border-b border-border/50">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 py-3">
          {tabs.map((tab) => {
            const isActive = filtroEstado === tab.value;
            return (
              <Pressable
                key={tab.value || 'all'}
                onPress={() => setFiltroEstado(tab.value)}
                className={`px-4 py-2 rounded-full mr-2 ${isActive ? 'bg-primary' : 'bg-surface border border-border'}`}
              >
                <Typography variant="body" className={`font-medium ${isActive ? 'text-primary-foreground' : 'text-text-muted'}`}>
                  {tab.label}
                </Typography>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color={Colors.light.primary} />
        </View>
      ) : pedidos.length === 0 ? (
        <View className="flex-1 justify-center items-center px-6">
          <Typography variant="h3" className="text-text-muted text-center mb-2">No hay pedidos</Typography>
          <Typography variant="body" className="text-text-muted text-center">
            No se encontraron pedidos con el estado seleccionado.
          </Typography>
        </View>
      ) : (
        <View className="flex-1">
          <FlatList
            className="flex-1 px-4 pt-4"
            data={pedidos}
          keyExtractor={(item) => item.id}
          renderItem={({ item: pedido }) => {
            const config = getEstadoConfig(pedido.estado);
            const isCliente = usuario?.rol === 'cliente';
            
            return (
              <Pressable
                onPress={() => router.push({
                  pathname: `/mis-pedidos/${pedido.id}`,
                  params: { pedido: JSON.stringify(pedido) }
                } as any)}
                className="bg-surface p-4 rounded-xl border border-border/50 mb-4 flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <View className="flex-row justify-between items-start">
                  <View className="flex-1 mr-4">
                    <Typography variant="h3" className="text-text mb-1" numberOfLines={1}>
                      {pedido.gig.nombre}
                    </Typography>
                    <Typography variant="body" className="text-text-muted text-sm">
                      {isCliente ? `Vendedor: ${pedido.vendedor.nombre}` : `Cliente: ${pedido.cliente.nombre}`}
                    </Typography>
                  </View>
                  <View className={`${config.bg} px-3 py-1 rounded-full`}>
                    <Typography variant="body" className={`${config.color} text-xs font-bold`}>
                      {config.label}
                    </Typography>
                  </View>
                </View>

                <View className="h-px bg-border/50 w-full my-1" />

                <View className="flex-row justify-between items-center">
                  <View>
                    <Typography variant="body" className="text-text-muted text-xs mb-0.5">Paquete</Typography>
                    <Typography variant="body" className="text-text font-medium">{pedido.paquete.nombre}</Typography>
                  </View>
                  <View className="items-end">
                    <Typography variant="body" className="text-text-muted text-xs mb-0.5">Total</Typography>
                    <Typography variant="h3" className="text-primary">${pedido.total}</Typography>
                  </View>
                </View>
              </Pressable>
            );
          }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
        />
        <Pagination page={page} totalPages={totalPages} onPageChange={fetchPedidos} />
      </View>
      )}
    </SafeAreaView>
  );
}
