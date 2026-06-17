import { UsuariosController } from '../controllers/UsuariosController';
import { InMemoryUsuariosRepository } from '../repositories/InMemoryUsuariosRepository';
import { UsuariosService } from '../services/UsuariosService';

export const usuariosRepository = new InMemoryUsuariosRepository();
export const usuariosService = new UsuariosService(usuariosRepository);
export const usuariosController = new UsuariosController(usuariosService);
