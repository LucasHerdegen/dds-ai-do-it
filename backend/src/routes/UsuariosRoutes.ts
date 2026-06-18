import { Router } from 'express';
import { usuariosController } from '../config/UsuariosDependencies';
import { loginSchema, registerSchema } from '../dtos/AuthDTOs';
import { validateSchema } from '../middlewares/ValidationMiddleware';

import { FavoritoParamSchema, ObtenerFavoritosSchema } from '../dtos/UsuarioDTOs';
import { authMiddleware } from '../middlewares/AuthMiddleware';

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

usuariosRoutes.get(
	'/me/favoritos',
	authMiddleware,
	validateSchema(ObtenerFavoritosSchema),
	usuariosController.obtenerFavoritos
);

usuariosRoutes.post(
	'/me/favoritos/:gigId',
	authMiddleware,
	validateSchema(FavoritoParamSchema),
	usuariosController.agregarFavorito
);

usuariosRoutes.delete(
	'/me/favoritos/:gigId',
	authMiddleware,
	validateSchema(FavoritoParamSchema),
	usuariosController.removerFavorito
);

export { usuariosRoutes };
