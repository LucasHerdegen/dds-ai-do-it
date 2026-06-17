import { Router } from 'express';
import { gigsController } from '../config/GigsDependencies';
import { BuscarGigsSchema } from '../dtos/GigDTOs';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const gigsRoutes = Router();

gigsRoutes.get('/', validateSchema(BuscarGigsSchema), gigsController.buscarGigs);

export { gigsRoutes };
