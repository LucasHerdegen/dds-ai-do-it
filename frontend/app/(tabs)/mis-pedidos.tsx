import { View } from 'react-native';
import { Typography } from '../../src/components/ui/Typography';

export default function MisPedidosScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-background px-4">
      <Typography variant="h2" className="text-text mb-2 text-center">
        Mis Pedidos
      </Typography>
      <Typography variant="body" className="text-text-muted text-center">
        Acá podrás ver y gestionar los servicios que compraste.
      </Typography>
    </View>
  );
}
