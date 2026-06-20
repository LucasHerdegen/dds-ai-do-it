import { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useAuthStore } from '@/src/store/useAuthStore';
import { Popup } from '@/src/components/ui/Popup';
import { Typography } from '@/src/components/ui/Typography';
import { Button } from '@/src/components/ui/Button';
import { SymbolView } from 'expo-symbols';
import { useRouter } from 'expo-router';

export default function PerfilScreen() {
  const { usuario, logout } = useAuthStore();
  const router = useRouter();

  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  const confirmLogout = () => {
    setShowLogoutPopup(false);
    logout();
    router.replace('/(auth)/login' as any);
  };

  const handleLogout = () => {
    setShowLogoutPopup(true);
  };

  if (!usuario) return null;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ padding: 24, alignItems: 'center' }}>
      <View className="w-full max-w-md bg-surface p-8 rounded-3xl border border-border shadow-sm items-center mt-8">

        <View className="w-24 h-24 bg-primary/20 rounded-full items-center justify-center mb-6">
           <SymbolView name={{ ios: 'person.fill', android: 'person', web: 'person' }} tintColor="#10B981" size={48} />
        </View>

        <Typography variant="h2" className="text-center mb-2">
          {usuario.nombre} {usuario.apellido}
        </Typography>
        
        <View className="bg-primary/10 px-4 py-1.5 rounded-full mb-8">
           <Typography variant="body" className="text-primary font-bold capitalize">
             {usuario.rol}
           </Typography>
        </View>

        <View className="w-full gap-4 mb-8">
          <View className="flex-row items-center bg-background p-4 rounded-xl border border-border">
            <SymbolView name={{ ios: 'envelope.fill', android: 'mail', web: 'mail' }} tintColor="#6B7280" size={24} />
            <Typography variant="body" className="ml-4 text-text font-medium">
              {usuario.email}
            </Typography>
          </View>
        </View>

        <Button className="w-full" variant="outline" onPress={handleLogout}>
          Cerrar Sesión
        </Button>
      </View>

      <Popup
        isOpen={showLogoutPopup}
        title="Cerrar Sesión"
        description="¿Estás seguro de que deseas cerrar sesión?"
        buttons={[
          { text: 'Cancelar', onPress: () => setShowLogoutPopup(false), variant: 'secondary' },
          { text: 'Cerrar Sesión', onPress: confirmLogout, danger: true }
        ]}
        onClose={() => setShowLogoutPopup(false)}
      />
    </ScrollView>
  );
}
