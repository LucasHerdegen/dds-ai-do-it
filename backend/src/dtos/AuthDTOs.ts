import { z } from 'zod';

export const registerSchema = z.object({
	body: z.object({
		nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
		apellido: z.string().min(2, 'El apellido debe tener al menos 2 caracteres'),
		email: z.email('El formato del email no es válido'),
		password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
		rol: z.enum(['cliente', 'freelancer'], { message: 'El rol es requerido' })
	})
});

export const loginSchema = z.object({
	body: z.object({
		email: z.email('El formato del email no es válido'),
		password: z.string().min(1, 'La contraseña es requerida')
	})
});

export type RegisterDTO = z.infer<typeof registerSchema>['body'];
export type LoginDTO = z.infer<typeof loginSchema>['body'];
