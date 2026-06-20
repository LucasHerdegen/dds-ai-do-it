import { Router } from 'express';
import { mensajesController } from '../config/MensajesDependencies';
import { MarcarLeidosSchema, ObtenerHistorialMensajesSchema } from '../dtos/MensajeDTOs';
import { authMiddleware } from '../middlewares/AuthMiddleware';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const mensajesRoutes = Router();

mensajesRoutes.get(
	'/conversaciones/list',
	authMiddleware,
	mensajesController.obtenerConversaciones
);

mensajesRoutes.get(
	'/:otroUsuarioId',
	authMiddleware,
	validateSchema(ObtenerHistorialMensajesSchema),
	mensajesController.obtenerHistorial
);

mensajesRoutes.put(
	'/:emisorId/leidos',
	authMiddleware,
	validateSchema(MarcarLeidosSchema),
	mensajesController.marcarComoLeidos
);

export { mensajesRoutes };
