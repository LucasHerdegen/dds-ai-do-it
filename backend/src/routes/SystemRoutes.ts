import { Router } from 'express';
import { SystemController } from '../controllers/SystemController';

const systemRoutes = Router();
const systemController = new SystemController();

systemRoutes.get('/', systemController.getHome);
systemRoutes.get('/health', systemController.getHealth);

export { systemRoutes };
