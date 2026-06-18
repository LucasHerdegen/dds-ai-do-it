import express from 'express';
import type { Express } from 'express';
import { createServer } from 'http';
import { SocketConfig } from './config/SocketConfig';
import { errorHandler } from './middlewares/ErrorHandler';
import { routes } from './routes';

import cors from 'cors';

const app: Express = express();
const httpServer = createServer(app);
const configuration = { port: process.env.PORT || 3000, host: process.env.HOST || '0.0.0.0' };

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.use(errorHandler);

new SocketConfig(httpServer);

httpServer.listen(configuration.port, () => console.log(`Server running on ${configuration.host}:${configuration.port}`));
