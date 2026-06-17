import { GigsController } from '../controllers/GigsController';
import { InMemoryCategoriasRepository } from '../repositories/InMemoryCategoriasRepository';
import { InMemoryGigsRepository } from '../repositories/InMemoryGigsRepository';
import { InMemoryOpinionesRepository } from '../repositories/InMemoryOpinionesRepository';
import { InMemoryUsuariosRepository } from '../repositories/InMemoryUsuariosRepository';
import { GigsService } from '../services/GigsService';

export const gigsRepository = new InMemoryGigsRepository();
export const opinionesRepository = new InMemoryOpinionesRepository();
export const categoriasRepository = new InMemoryCategoriasRepository();
export const usuariosRepository = new InMemoryUsuariosRepository();

export const gigsService = new GigsService(
	gigsRepository,
	opinionesRepository,
	categoriasRepository,
	usuariosRepository
);

export const gigsController = new GigsController(gigsService);
