import { GigsController } from '../controllers/GigsController';
import { InMemoryGigsRepository } from '../repositories/InMemoryGigsRepository';
import { InMemoryOpinionesRepository } from '../repositories/InMemoryOpinionesRepository';
import { GigsService } from '../services/GigsService';

export const gigsRepository = new InMemoryGigsRepository();
export const opinionesRepository = new InMemoryOpinionesRepository();
export const gigsService = new GigsService(gigsRepository, opinionesRepository);
export const gigsController = new GigsController(gigsService);
