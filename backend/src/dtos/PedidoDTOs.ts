import { z } from 'zod';
import { EstadoPedido } from '../domain/EstadoPedido';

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
	})
});

export type CrearPedidoDTO = z.infer<typeof CrearPedidoSchema>['body'];
export type ActualizarEstadoPedidoDTO = z.infer<typeof ActualizarEstadoPedidoSchema>['body'];
