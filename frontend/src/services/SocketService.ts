import { StorageService } from './StorageService';
import { io, Socket } from 'socket.io-client';

class SocketService
{
	private socket: Socket | null = null;
	private readonly URL = process.env.EXPO_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:3000';

	public async connect()
	{
		if (this.socket?.connected) return;

		const token = await StorageService.getItemAsync('jwt_token');

		if (!token) return;

		this.socket = io(this.URL, {
			auth: { token },
			transports: ['websocket'],
			autoConnect: true,
			reconnection: true,
			reconnectionAttempts: Infinity,
			reconnectionDelay: 1000,
			reconnectionDelayMax: 5000
		});

		this.socket.on('connect', () =>
		{
			console.log('[Socket] Connected');
		});

		this.socket.on('disconnect', reason =>
		{
			console.log(`[Socket] Disconnected: ${reason}`);
		});
	}

	public disconnect()
	{
		if (this.socket)
		{
			this.socket.disconnect();
			this.socket = null;
		}
	}

	public getSocket(): Socket | null
	{
		return this.socket;
	}
}

export const socketService = new SocketService();
