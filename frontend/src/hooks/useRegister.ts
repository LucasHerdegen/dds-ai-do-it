import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AuthService } from '../services/AuthService';
import { useToastStore } from '../store/useToastStore';

const registerSchema = z.object({
	nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
	apellido: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
	email: z.string().email('El formato del email no es válido'),
	password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
	rol: z.enum(['cliente', 'freelancer'] as const, { error: 'El rol es requerido' })
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export function useRegister()
{
	const [isLoading, setIsLoading] = useState(false);
	const router = useRouter();
	const showToast = useToastStore(state => state.showToast);

	const { control, handleSubmit } = useForm<RegisterFormData>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			nombre: '',
			apellido: '',
			email: '',
			password: '',
			rol: 'cliente' // default rol
		}
	});

	const handleRegister = async (data: RegisterFormData) =>
	{
		setIsLoading(true);
		try
		{
			await AuthService.register(data);

			showToast('¡Cuenta creada exitosamente! Ahora podés iniciar sesión.', 'success');
			router.replace('/(auth)/login' as any);
		} catch (error: any)
		{
			showToast(error.message || 'Error al crear la cuenta', 'error');
		} finally
		{
			setIsLoading(false);
		}
	};

	return {
		control,
		handleSubmit: handleSubmit(handleRegister),
		isLoading
	};
}
