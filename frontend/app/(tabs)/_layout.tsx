import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import Colors from '@/src/constants/Colors';
import { useColorScheme } from '@/src/components/useColorScheme';
import { useClientOnlyValue } from '@/src/components/useClientOnlyValue';

import { useAuthStore } from '@/src/store/useAuthStore';

export default function TabLayout()
{
	const colorScheme = useColorScheme();
	const { isAuthenticated, usuario } = useAuthStore();

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: Colors[colorScheme].tint,
				headerShown: false, // We will use our own generic NavBar in the root layout
				tabBarStyle: {
					backgroundColor: Colors[colorScheme].background,
					borderTopColor: Colors[colorScheme].border
				}
			}}
		>
			<Tabs.Screen
				name='index'
				options={{
					title: 'Inicio',
					tabBarIcon: ({ color }) => (
						<SymbolView name={{ ios: 'house.fill', android: 'house', web: 'house' }} tintColor={color} size={28} />
					)
				}}
			/>
			<Tabs.Screen
				name='explorar'
				options={{
					title: 'Explorar',
					tabBarIcon: ({ color }) => (
						<SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={color} size={28} />
					)
				}}
			/>
			<Tabs.Screen
				name='mensajes'
				options={{
					title: 'Mensajes',
					href: isAuthenticated ? '/(tabs)/mensajes' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView name={{ ios: 'message.fill', android: 'chat', web: 'chat' }} tintColor={color} size={28} />
					)
				}}
			/>
			<Tabs.Screen
				name='mis-pedidos'
				options={{
					title: 'Pedidos',
					href: isAuthenticated && usuario?.rol === 'cliente' ? '/(tabs)/mis-pedidos' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView name={{ ios: 'cart.fill', android: 'cart', web: 'cart' }} tintColor={color} size={28} />
					)
				}}
			/>
			<Tabs.Screen
				name='mis-gigs'
				options={{
					title: 'Gigs',
					href: isAuthenticated && usuario?.rol === 'freelancer' ? '/(tabs)/mis-gigs' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView name={{ ios: 'briefcase.fill', android: 'briefcase', web: 'briefcase' }} tintColor={color} size={28} />
					)
				}}
			/>
			<Tabs.Screen
				name='perfil'
				options={{
					title: 'Perfil',
					href: isAuthenticated ? '/(tabs)/perfil' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView name={{ ios: 'person.fill', android: 'person', web: 'person' }} tintColor={color} size={28} />
					)
				}}
			/>
		</Tabs>
	);
}
