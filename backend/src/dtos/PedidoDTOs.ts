import { z } from 'zod';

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

export type CrearPedidoDTO = z.infer<typeof CrearPedidoSchema>['body'];
