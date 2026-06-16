import { Router } from 'express';
import { pedidosRoutes } from './PedidosRoutes';
import { systemRoutes } from './SystemRoutes';

const routes = Router();

routes.use('/', systemRoutes);
routes.use('/pedidos', pedidosRoutes);

export { routes };
