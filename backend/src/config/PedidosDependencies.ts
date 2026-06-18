import { PedidosController } from '../controllers/PedidosController';
import { InMemoryPedidosRepository } from '../repositories/InMemoryPedidosRepository';
import { PedidosService } from '../services/PedidosService';
import { gigsRepository, opinionesRepository } from './GigsDependencies';
import { usuariosRepository } from './UsuariosDependencies';

export const pedidosRepository = new InMemoryPedidosRepository();
export const pedidosService = new PedidosService(pedidosRepository, gigsRepository, usuariosRepository, opinionesRepository);
export const pedidosController = new PedidosController(pedidosService);
