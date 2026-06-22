import { useColorScheme } from '@/src/components/useColorScheme';
import Colors from '@/src/constants/Colors';
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { useAuthStore } from '@/src/store/useAuthStore';

export default function TabLayout()
{
	const colorScheme = useColorScheme();
	const { isAuthenticated, usuario } = useAuthStore();

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: Colors[colorScheme].tint,
				headerShown: false,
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
						<SymbolView
							name={{ ios: 'house.fill', android: 'house', web: 'house' }}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
			<Tabs.Screen
				name='explorar'
				options={{
					title: 'Explorar',
					tabBarIcon: ({ color }) => (
						<SymbolView
							name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
			<Tabs.Screen
				name='mensajes'
				options={{
					title: 'Mensajes',
					href: isAuthenticated ? '/(tabs)/mensajes' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView
							name={{ ios: 'message.fill', android: 'chat', web: 'chat' }}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
			<Tabs.Screen
				name='favoritos'
				options={{
					title: 'Favoritos',
					href: isAuthenticated ? ('/(tabs)/favoritos' as any) : null,
					tabBarIcon: ({ color }) => (
						<SymbolView
							name={{ ios: 'heart.fill', android: 'favorite', web: 'favorite' } as any}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
			<Tabs.Screen
				name='mis-pedidos'
				options={{
					title: 'Pedidos',
					href: isAuthenticated ? '/(tabs)/mis-pedidos' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView
							name={{ ios: 'cart.fill', android: 'shopping_cart', web: 'shopping_cart' } as any}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
			<Tabs.Screen
				name='mis-gigs'
				options={{
					title: 'Gigs',
					href: isAuthenticated && usuario?.rol === 'freelancer' ? '/(tabs)/mis-gigs' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView
							name={{ ios: 'briefcase.fill', android: 'work', web: 'work' } as any}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
			<Tabs.Screen
				name='perfil'
				options={{
					title: 'Perfil',
					href: isAuthenticated ? '/(tabs)/perfil' : null,
					tabBarIcon: ({ color }) => (
						<SymbolView
							name={{ ios: 'person.fill', android: 'person', web: 'person' }}
							tintColor={color}
							size={28}
						/>
					)
				}}
			/>
		</Tabs>
	);
}
