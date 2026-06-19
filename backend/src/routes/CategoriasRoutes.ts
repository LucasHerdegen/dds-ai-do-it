import { Router } from 'express';
import { CategoriasController } from '../controllers/CategoriasController';
import { InMemoryCategoriasRepository } from '../repositories/InMemoryCategoriasRepository';

const router = Router();
const categoriasRepository = new InMemoryCategoriasRepository();
const categoriasController = new CategoriasController(categoriasRepository);

router.get('/', categoriasController.obtenerCategorias);

export { router as categoriasRoutes };
