import { MensajesController } from '../controllers/MensajesController';
import { MensajesService } from '../services/MensajesService';
import { mensajesRepository, usuariosRepository } from './Repositories';

const mensajesService = new MensajesService(mensajesRepository, usuariosRepository);
export const mensajesController = new MensajesController(mensajesService);
export { mensajesService };
