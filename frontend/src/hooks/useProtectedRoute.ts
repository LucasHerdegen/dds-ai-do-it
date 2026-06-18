import { useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';

export function useProtectedRoute()
{
	const segments = useSegments();
	const router = useRouter();
	const { isAuthenticated } = useAuthStore();

	  useEffect(() => {
    const inAuthGroup = (segments[0] as string) === '(auth)';
    const currentTab = segments[1] as string;

    // Tabs that require authentication
    const protectedTabs = ['mensajes', 'perfil'];
    const isProtectedTab = (segments[0] as string) === '(tabs)' && protectedTabs.includes(currentTab);

    if (!isAuthenticated && isProtectedTab) {
      // If the user is not authenticated and tries to access a protected tab, redirect to login
      router.replace('/(auth)/login' as any);
    } else if (isAuthenticated && inAuthGroup) {
      // If the user is authenticated and in the auth group, redirect them to the home page
      router.replace('/(tabs)' as any);
    }
  }, [isAuthenticated, segments, router]);
}
