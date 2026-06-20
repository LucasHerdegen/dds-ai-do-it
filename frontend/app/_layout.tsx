import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { NavBar } from '@/src/components/ui/NavBar';
import { ToastProvider } from '@/src/components/ui/Toast';
import { useColorScheme } from '@/src/components/useColorScheme';
import { useProtectedRoute } from '@/src/hooks/useProtectedRoute';
import { socketService } from '@/src/services/SocketService';
import { StorageService } from '@/src/services/StorageService';
import { useAuthStore } from '@/src/store/useAuthStore';
import { Usuario } from '@/src/types';

export {
	// Catch any errors thrown by the Layout component.
	ErrorBoundary
} from 'expo-router';

export const unstable_settings = {
	// Ensure that reloading on `/modal` keeps a back button present.
	initialRouteName: '(tabs)'
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout()
{
	const [loaded, error] = useFonts({
		SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf')
	});

	const login = useAuthStore(state => state.login);
	const logout = useAuthStore(state => state.logout);

	useEffect(() =>
	{
		async function checkSession()
		{
			try
			{
				const token = await StorageService.getItemAsync('jwt_token');
				const userStr = await StorageService.getItemAsync('user_data');
				if (token && userStr)
				{
					const user: Usuario = JSON.parse(userStr);
					login(token, user);
				} else
					logout();
			} catch (e)
			{
				console.error('Error recovering session', e);
				logout();
			}
		}
		checkSession();
	}, [login, logout]);

	// Expo Router uses Error Boundaries to catch errors in the navigation tree.
	useEffect(() =>
	{
		if (error) throw error;
	}, [error]);

	useEffect(() =>
	{
		if (loaded)
		{
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	if (!loaded)
	{
		return null;
	}

	return <RootLayoutNav />;
}

function RootLayoutNav()
{
	const colorScheme = useColorScheme();
	useProtectedRoute();
	const isAuthenticated = useAuthStore(state => state.isAuthenticated);

	useEffect(() =>
	{
		if (isAuthenticated)
			socketService.connect();
		else
			socketService.disconnect();
	}, [isAuthenticated]);

	return (
		<ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
			<NavBar />
			<Stack>
				<Stack.Screen name='(auth)' options={{ headerShown: false }} />
				<Stack.Screen name='(tabs)' options={{ headerShown: false }} />
				<Stack.Screen name='modal' options={{ presentation: 'modal' }} />
			</Stack>
			<ToastProvider />
		</ThemeProvider>
	);
}
