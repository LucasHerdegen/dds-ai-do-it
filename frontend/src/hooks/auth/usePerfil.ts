import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';

export function usePerfil()
{
	const { usuario, logout } = useAuthStore();
	const router = useRouter();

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

	const handleCancelLogout = () =>
	{
		setShowLogoutPopup(false);
	};

	return {
		usuario,
		showLogoutPopup,
		confirmLogout,
		handleLogout,
		handleCancelLogout
	};
}
