import { InMemoryCambiosEstadoRepository } from '../repositories/InMemoryCambiosEstadoRepository';
import { InMemoryCategoriasRepository } from '../repositories/InMemoryCategoriasRepository';
import { InMemoryGigsRepository } from '../repositories/InMemoryGigsRepository';
import { InMemoryOpinionesRepository } from '../repositories/InMemoryOpinionesRepository';
import { InMemoryPedidosRepository } from '../repositories/InMemoryPedidosRepository';
import { InMemoryUsuariosRepository } from '../repositories/InMemoryUsuariosRepository';

export const usuariosRepository = new InMemoryUsuariosRepository();
export const gigsRepository = new InMemoryGigsRepository();
export const categoriasRepository = new InMemoryCategoriasRepository();
export const opinionesRepository = new InMemoryOpinionesRepository();
export const pedidosRepository = new InMemoryPedidosRepository();
export const cambiosEstadoRepository = new InMemoryCambiosEstadoRepository();
