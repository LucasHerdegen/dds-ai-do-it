import { Router } from 'express';
import { gigsRoutes } from './GigsRoutes';
import { pedidosRoutes } from './PedidosRoutes';
import { systemRoutes } from './SystemRoutes';
import { usuariosRoutes } from './UsuariosRoutes';

const routes = Router();

routes.use('/', systemRoutes);
routes.use('/auth', usuariosRoutes);
routes.use('/pedidos', pedidosRoutes);
routes.use('/gigs', gigsRoutes);

export { routes };
