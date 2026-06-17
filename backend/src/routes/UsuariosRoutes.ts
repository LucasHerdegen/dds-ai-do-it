import { Router } from 'express';
import { UsuariosController } from '../controllers/UsuariosController';
import { loginSchema, registerSchema } from '../dtos/AuthDTOs';
import { validateSchema } from '../middlewares/ValidationMiddleware';
import { InMemoryUsuariosRepository } from '../repositories/InMemoryUsuariosRepository';
import { UsuariosService } from '../services/UsuariosService';

const usuariosRoutes = Router();

const usuariosRepository = new InMemoryUsuariosRepository();
const usuariosService = new UsuariosService(usuariosRepository);
const usuariosController = new UsuariosController(usuariosService);

usuariosRoutes.post(
	'/register',
	validateSchema(registerSchema),
	usuariosController.register
);

usuariosRoutes.post(
	'/login',
	validateSchema(loginSchema),
	usuariosController.login
);

export { usuariosRoutes };
