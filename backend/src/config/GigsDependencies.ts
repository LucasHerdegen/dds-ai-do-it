import { GigsController } from '../controllers/GigsController';
import { GigsService } from '../services/GigsService';
import { categoriasRepository, gigsRepository, opinionesRepository, usuariosRepository } from './Repositories';

export const gigsService = new GigsService(
	gigsRepository,
	opinionesRepository,
	categoriasRepository,
	usuariosRepository
);

export const gigsController = new GigsController(gigsService);
