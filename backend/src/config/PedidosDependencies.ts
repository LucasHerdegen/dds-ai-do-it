import { PedidosController } from '../controllers/PedidosController';
import { InMemoryPedidosRepository } from '../repositories/InMemoryPedidosRepository';
import { PedidosService } from '../services/PedidosService';
import { gigsRepository } from './GigsDependencies';
import { usuariosRepository } from './UsuariosDependencies';

export const pedidosRepository = new InMemoryPedidosRepository();
export const pedidosService = new PedidosService(pedidosRepository, gigsRepository, usuariosRepository);
export const pedidosController = new PedidosController(pedidosService);
