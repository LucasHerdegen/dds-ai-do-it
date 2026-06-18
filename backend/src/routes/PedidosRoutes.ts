import { Router } from 'express';
import { pedidosController } from '../config/PedidosDependencies';
import {
	ActualizarEstadoPedidoSchema,
	CalificarPedidoSchema,
	CancelarPedidoSchema,
	CrearPedidoSchema,
	ObtenerHistorialPedidoSchema,
	ObtenerPedidosPorGigSchema,
	ObtenerPedidosSchema
} from '../dtos/PedidoDTOs';
import { authMiddleware } from '../middlewares/AuthMiddleware';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const pedidosRoutes = Router();

pedidosRoutes.use(authMiddleware);

pedidosRoutes.get('/', validateSchema(ObtenerPedidosSchema), pedidosController.obtenerPedidos);

pedidosRoutes.get(
	'/gig/:gigId',
	validateSchema(ObtenerPedidosPorGigSchema),
	pedidosController.obtenerPedidosPorGig
);

pedidosRoutes.post(
	'/',
	validateSchema(CrearPedidoSchema),
	pedidosController.crearPedido
);

pedidosRoutes.patch(
	'/:id/cancelar',
	validateSchema(CancelarPedidoSchema),
	pedidosController.cancelarPedido
);

pedidosRoutes.patch(
	'/:id/estado',
	validateSchema(ActualizarEstadoPedidoSchema),
	pedidosController.actualizarEstadoPedido
);

pedidosRoutes.post(
	'/:id/calificar',
	validateSchema(CalificarPedidoSchema),
	pedidosController.calificarPedido
);

pedidosRoutes.get(
	'/:id/historial',
	validateSchema(ObtenerHistorialPedidoSchema),
	pedidosController.obtenerHistorialPedido
);

export { pedidosRoutes };
