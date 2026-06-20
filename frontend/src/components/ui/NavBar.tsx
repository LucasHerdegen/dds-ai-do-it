import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/useAuthStore';
import { Button } from './Button';
import { Typography } from './Typography';
import { Popup } from './Popup';

export function NavBar()
{
	const router = useRouter();
	const { isAuthenticated, usuario, logout } = useAuthStore();
	const [showLogoutPopup, setShowLogoutPopup] = useState(false);

	const confirmLogout = () =>
	{
		setShowLogoutPopup(false);
		logout();
		router.replace('/(auth)/login' as any);
	};

	const handleLogout = () =>
	{
		setShowLogoutPopup(true);
	};

	return (
		<SafeAreaView edges={['top']} className='bg-background border-b border-surface'>
			<View
				className={`flex-row items-center justify-between px-6 py-4 bg-background ${
					Platform.OS === 'web' ? 'w-full' : ''
				}`}
			>
				<TouchableOpacity onPress={() => router.replace('/(tabs)' as any)}>
					<Typography variant='h1' className='m-0 font-extrabold flex-row'>
						<Text className='text-primary'>AI</Text>
						<Text className='text-text'>Do It</Text>
					</Typography>
				</TouchableOpacity>

				<View className='flex-row items-center gap-4'>
					{isAuthenticated
						? (
							<>
								<Typography variant='body' className='text-text-muted hidden md:flex'>
									Hola, {usuario?.nombre}
								</Typography>
								<Button variant='outline' size='sm' onPress={handleLogout}>
									Salir
								</Button>
							</>
						)
						: (
							<>
								<Button variant='ghost' size='sm' onPress={() => router.push('/(auth)/login' as any)}>
									Entrar
								</Button>
								<Button size='sm' onPress={() => router.push('/(auth)/register' as any)}>
									Registrarse
								</Button>
							</>
						)}
				</View>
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
		</SafeAreaView>
	);
}
