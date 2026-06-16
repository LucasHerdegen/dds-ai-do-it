import { Router } from 'express';
import { systemRoutes } from './SystemRoutes';

const routes = Router();

routes.use('/', systemRoutes);

export { routes };
