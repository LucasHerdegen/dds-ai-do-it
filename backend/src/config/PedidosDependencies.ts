import { PedidosController } from '../controllers/PedidosController';
import { InMemoryPedidosRepository } from '../repositories/InMemoryPedidosRepository';
import { PedidosService } from '../services/PedidosService';

// Mock repositories (to be replaced with real ones later)
const mockGigRepo = { buscarPorId: (id: string) => null };
const mockPaqueteRepo = { buscarPorId: (id: string) => null };
const mockUsuarioRepo = { buscarPorId: (id: string) => null };

export const pedidosRepository = new InMemoryPedidosRepository();
export const pedidosService = new PedidosService(pedidosRepository, mockGigRepo, mockPaqueteRepo, mockUsuarioRepo);
export const pedidosController = new PedidosController(pedidosService);
