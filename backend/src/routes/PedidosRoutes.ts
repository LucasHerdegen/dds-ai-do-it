import { Router } from 'express';
import { pedidosController } from '../config/PedidosDependencies';
import { CancelarPedidoSchema, CrearPedidoSchema } from '../dtos/PedidoDTOs';
import { authMiddleware } from '../middlewares/AuthMiddleware';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const pedidosRoutes = Router();

pedidosRoutes.use(authMiddleware);

pedidosRoutes.get('/', pedidosController.obtenerPedidos);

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

export { pedidosRoutes };
