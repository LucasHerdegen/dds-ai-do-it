import { Router } from 'express';
import { usuariosController } from '../config/UsuariosDependencies';
import { loginSchema, registerSchema } from '../dtos/AuthDTOs';
import { validateSchema } from '../middlewares/ValidationMiddleware';

const usuariosRoutes = Router();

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
