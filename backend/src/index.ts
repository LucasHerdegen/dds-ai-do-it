import express from 'express';
import type { Express } from 'express';
import { createServer } from 'http';
import { SocketConfig } from './config/SocketConfig';
import { errorHandler } from './middlewares/ErrorHandler';
import { routes } from './routes';

const app: Express = express();
const httpServer = createServer(app);
const configuration = { port: process.env.PORT || 3000, host: process.env.HOST || 'http://localhost' };

app.use(express.json());

app.use('/', routes);

app.use(errorHandler);

new SocketConfig(httpServer);

httpServer.listen(configuration.port, () => console.log(`Server running on ${configuration.host}:${configuration.port}`));
