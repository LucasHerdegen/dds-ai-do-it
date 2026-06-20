import type { NextFunction, Request, Response } from 'express';
import type { IMensajesService } from '../services/IMensajesService';

export class MensajesController
{
	constructor(private readonly mensajesService: IMensajesService)
	{}

	public obtenerHistorial = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const otroUsuarioId = req.params.otroUsuarioId as string;
			const { page, limit } = req.query as any;

			const historial = await this.mensajesService.obtenerHistorial(usuarioId, otroUsuarioId, Number(page), Number(limit));
			res.status(200).json(historial);
		} catch (error: any)
		{
			next(error);
		}
	};

	public obtenerConversaciones = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const conversaciones = await this.mensajesService.obtenerConversaciones(usuarioId);
			res.status(200).json(conversaciones);
		} catch (error: any)
		{
			next(error);
		}
	};

	public marcarComoLeidos = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const receptorId = (req as any).user.id;
			const emisorId = req.params.emisorId as string;

			await this.mensajesService.marcarComoLeidos(emisorId, receptorId);
			res.status(204).send();
		} catch (error: any)
		{
			next(error);
		}
	};
}
