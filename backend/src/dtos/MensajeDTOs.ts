import { z } from 'zod';
import { PaginationQuerySchema } from './CommonDTOs';

export const ObtenerHistorialMensajesSchema = z.object({
	params: z.object({
		otroUsuarioId: z.uuid({ message: 'El id del usuario debe ser un UUID válido' })
	}),
	query: PaginationQuerySchema.shape.query.optional().default({ page: 1, limit: 10 })
});

export const MarcarLeidosSchema = z.object({
	params: z.object({
		emisorId: z.uuid({ message: 'El id del emisor debe ser un UUID válido' })
	})
});

export interface MensajeResponseDTO
{
	id: string;
	emisorId: string;
	receptorId: string;
	contenido: string;
	fechaEnvio: Date;
	leido: boolean;
}

export interface ConversacionResponseDTO
{
	otroUsuario: {
		id: string;
		nombre: string;
		apellido: string;
		rol: string;
	};
	ultimoMensaje: {
		contenido: string;
		fechaEnvio: Date;
		leido: boolean;
		emisorId: string;
	};
	mensajesNoLeidos: number;
}
