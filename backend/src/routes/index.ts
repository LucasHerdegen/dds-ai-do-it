import { Router } from 'express';
import { gigsRoutes } from './GigsRoutes';
import { pedidosRoutes } from './PedidosRoutes';
import { systemRoutes } from './SystemRoutes';
import { usuariosRoutes } from './UsuariosRoutes';
import { mensajesRoutes } from './MensajesRoutes';
import { categoriasRoutes } from './CategoriasRoutes';

const routes = Router();

routes.use('/', systemRoutes);
routes.use('/auth', usuariosRoutes);
routes.use('/pedidos', pedidosRoutes);
routes.use('/gigs', gigsRoutes);
routes.use('/mensajes', mensajesRoutes);
routes.use('/categorias', categoriasRoutes);

export { routes };
