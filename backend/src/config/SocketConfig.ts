import { Server as HttpServer } from 'http';
import jwt from 'jsonwebtoken';
import { Server, Socket } from 'socket.io';
import { mensajesService } from './MensajesDependencies';

const JWT_SECRET = process.env.JWT_SECRET || 'secret-key';

export class SocketConfig
{
	private io: Server;
	private connectedUsers: Map<string, string> = new Map(); // userId -> socketId

	constructor(server: HttpServer)
	{
		this.io = new Server(server, {
			cors: { origin: '*' }
		});

		this.setupMiddleware();
		this.setupEvents();
	}

	private setupMiddleware(): void
	{
		this.io.use((socket: Socket, next) =>
		{
			const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
			if (!token)
				return next(new Error('Autenticación fallida: No se proporcionó token'));

			try
			{
				const payload = jwt.verify(token, JWT_SECRET) as { id: string; rol?: string; };
				socket.data.user = payload;
				next();
			} catch (err)
			{
				next(new Error('Autenticación fallida: Token inválido'));
			}
		});
	}

	private setupEvents(): void
	{
		this.io.on('connection', (socket: Socket) =>
		{
			const userId = socket.data.user?.id;
			if (!userId) return;

			this.connectedUsers.set(userId, socket.id);
			console.log(`Usuario conectado: ${userId} en socket ${socket.id}`);

			socket.on('enviar_mensaje', async (data: { receptorId: string; contenido: string; }) =>
			{
				try
				{
					const mensajeGuardado = await mensajesService.enviarMensaje(userId, data.receptorId, data.contenido);

					socket.emit('mensaje_enviado', mensajeGuardado);

					const receptorSocketId = this.connectedUsers.get(data.receptorId);
					if (receptorSocketId)
						this.io.to(receptorSocketId).emit('nuevo_mensaje', mensajeGuardado);
				} catch (error)
				{
					console.error('Error al enviar mensaje por websocket:', error);
					socket.emit('error_mensaje', { error: 'No se pudo enviar el mensaje' });
				}
			});

			socket.on('disconnect', () =>
			{
				this.connectedUsers.delete(userId);
				console.log(`Usuario desconectado: ${userId}`);
			});
		});
	}
}
