import { Router } from 'express';
import { pedidosRoutes } from './PedidosRoutes';
import { systemRoutes } from './SystemRoutes';
import { gigsRoutes } from './GigsRoutes';

const routes = Router();

routes.use('/', systemRoutes);
routes.use('/pedidos', pedidosRoutes);
routes.use('/gigs', gigsRoutes);

export { routes };

