import { z } from 'zod';
import { EstadoPedido } from '../domain/EstadoPedido';
import { PaginationQuerySchema } from './CommonDTOs';

export const CrearPedidoSchema = z.object({
	body: z.object({
		gigId: z.uuid({ message: 'gigId debe ser un UUID válido' }),
		paqueteId: z.uuid({ message: 'paqueteId debe ser un UUID válido' })
	})
});

export const CancelarPedidoSchema = z.object({
	params: z.object({
		id: z.uuid({ message: 'El id del pedido debe ser un UUID válido' })
	})
});

export const ObtenerHistorialPedidoSchema = z.object({
	params: z.object({
		id: z.uuid({ message: 'El id del pedido debe ser un UUID válido' })
	}),
	query: PaginationQuerySchema.shape.query.optional().default({ page: 1, limit: 10 })
});

export const ActualizarEstadoPedidoSchema = z.object({
	params: z.object({
		id: z.uuid({ message: 'El id del pedido debe ser un UUID válido' })
	}),
	body: z.object({
		estado: z.nativeEnum(EstadoPedido, {
			message: 'Estado de pedido inválido'
		})
	})
});

export const ObtenerPedidosPorGigSchema = z.object({
	params: z.object({
		gigId: z.uuid({ message: 'El id del gig debe ser un UUID válido' })
	}),
	query: PaginationQuerySchema.shape.query.optional().default({ page: 1, limit: 10 })
});

export const ObtenerPedidosSchema = z.object({
	query: PaginationQuerySchema.shape.query.optional().default({ page: 1, limit: 10 })
});

export const CalificarPedidoSchema = z.object({
	params: z.object({
		id: z.uuid({ message: 'El id del pedido debe ser un UUID válido' })
	}),
	body: z.object({
		puntuacion: z.number().int().min(1, 'La puntuación debe ser entre 1 y 5').max(
			5,
			'La puntuación debe ser entre 1 y 5'
		),
		detalle: z.string().min(1, 'El detalle de la opinión es requerido')
	})
});

export interface PedidoResponseDTO
{
	id: string;
	cliente: {
		id: string;
		nombre: string;
	};
	gig: {
		id: string;
		nombre: string;
	};
	vendedor: {
		id: string;
		nombre: string;
	};
	paquete: {
		id: string;
		nombre: string;
	};
	total: number;
	estado: string;
	puntuacion: number;
}

export type CrearPedidoDTO = z.infer<typeof CrearPedidoSchema>['body'];
export type ActualizarEstadoPedidoDTO = z.infer<typeof ActualizarEstadoPedidoSchema>['body'];
export type CalificarPedidoDTO = z.infer<typeof CalificarPedidoSchema>['body'];
