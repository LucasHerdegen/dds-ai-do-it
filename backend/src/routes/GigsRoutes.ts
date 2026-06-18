import { Router } from 'express';
import { gigsController } from '../config/GigsDependencies';
import {
	ActualizarGigSchema,
	BuscarGigsSchema,
	BuscarMisGigsSchema,
	CrearGigSchema,
	EliminarGigSchema,
	ObtenerOpinionesGigSchema
} from '../dtos/GigDTOs';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const gigsRoutes = Router();

gigsRoutes.get('/', validateSchema(BuscarGigsSchema), gigsController.buscarGigs);
gigsRoutes.post('/', validateSchema(CrearGigSchema), gigsController.crearGig);
gigsRoutes.put('/:id', validateSchema(ActualizarGigSchema), gigsController.actualizarGig);
gigsRoutes.delete('/:id', validateSchema(EliminarGigSchema), gigsController.eliminarGig);
gigsRoutes.get('/vendedor/:vendedorId', validateSchema(BuscarMisGigsSchema), gigsController.buscarPorVendedor);
gigsRoutes.get('/:id/opiniones', validateSchema(ObtenerOpinionesGigSchema), gigsController.obtenerOpinionesDeGig);

export { gigsRoutes };
