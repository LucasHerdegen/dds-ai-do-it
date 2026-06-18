import { UsuariosController } from '../controllers/UsuariosController';
import { UsuariosService } from '../services/UsuariosService';
import { gigsRepository, opinionesRepository, usuariosRepository } from './Repositories';

export const usuariosService = new UsuariosService(usuariosRepository, gigsRepository, opinionesRepository);
export const usuariosController = new UsuariosController(usuariosService);
