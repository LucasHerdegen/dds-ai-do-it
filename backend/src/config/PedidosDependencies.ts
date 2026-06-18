import { PedidosController } from '../controllers/PedidosController';
import { PedidosService } from '../services/PedidosService';
import {
	cambiosEstadoRepository,
	gigsRepository,
	opinionesRepository,
	pedidosRepository,
	usuariosRepository
} from './Repositories';

export const pedidosService = new PedidosService(
	pedidosRepository,
	gigsRepository,
	usuariosRepository,
	opinionesRepository,
	cambiosEstadoRepository
);

export const pedidosController = new PedidosController(pedidosService);
