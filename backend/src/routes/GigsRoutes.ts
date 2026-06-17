import { Router } from 'express';
import { gigsController } from '../config/GigsDependencies';
import {
	ActualizarGigSchema,
	BuscarGigsSchema,
	BuscarMisGigsSchema,
	CrearGigSchema,
	EliminarGigSchema
} from '../dtos/GigDTOs';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const gigsRoutes = Router();

gigsRoutes.get('/', validateSchema(BuscarGigsSchema), gigsController.buscarGigs);
gigsRoutes.post('/', validateSchema(CrearGigSchema), gigsController.crearGig);
gigsRoutes.put('/:id', validateSchema(ActualizarGigSchema), gigsController.actualizarGig);
gigsRoutes.delete('/:id', validateSchema(EliminarGigSchema), gigsController.eliminarGig);
gigsRoutes.get('/vendedor/:vendedorId', validateSchema(BuscarMisGigsSchema), gigsController.buscarPorVendedor);

export { gigsRoutes };
