import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AuthService } from '../services/AuthService';
import { StorageService } from '../services/StorageService';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

const loginSchema = z.object({
	email: z.string().email('El formato del email no es válido'),
	password: z.string().min(1, 'La contraseña es requerida')
});

export type LoginFormData = z.infer<typeof loginSchema>;

export function useLogin()
{
	const [isLoading, setIsLoading] = useState(false);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const router = useRouter();

	const login = useAuthStore(state => state.login);
	const showToast = useToastStore(state => state.showToast);

	const { control, handleSubmit } = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: '',
			password: ''
		}
	});

	const handleLogin = async (data: LoginFormData) =>
	{
		setIsLoading(true);
		setErrorMsg(null);
		try
		{
			const response = await AuthService.login(data);

			await StorageService.setItemAsync('jwt_token', response.token);
			await StorageService.setItemAsync('user_data', JSON.stringify(response.usuario));

			login(response.token, response.usuario);

			showToast('¡Bienvenido de vuelta!', 'success');
			router.replace('/(tabs)' as any);
		} catch (error: any)
		{
			const msg = error.message || 'Error al iniciar sesión';
			setErrorMsg(msg);
			showToast(msg, 'error');
		} finally
		{
			setIsLoading(false);
		}
	};

	return {
		control,
		handleSubmit: handleSubmit(handleLogin),
		isLoading,
		errorMsg
	};
}
