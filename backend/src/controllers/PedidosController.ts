import type { NextFunction, Request, Response } from 'express';
import type { IPedidosService } from '../services/IPedidosService';

export class PedidosController
{
	constructor(private readonly pedidosService: IPedidosService)
	{}

	public crearPedido = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const { gigId, paqueteId } = req.body;

			const pedido = await this.pedidosService.crearPedido(usuarioId, gigId, paqueteId);

			res.status(201).json({ data: pedido });
		} catch (error: any)
		{
			next(error);
		}
	};

	public cancelarPedido = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const id = req.params.id as string;

			const pedido = await this.pedidosService.cancelarPedido(id, usuarioId);

			res.status(200).json({ data: pedido, message: 'Pedido cancelado exitosamente' });
		} catch (error: any)
		{
			next(error);
		}
	};

	public obtenerPedidos = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const rol = (req as any).user.rol === 'freelancer' ? 'freelancer' : 'cliente';
			const { page, limit, estado } = req.query as any;

			const pedidos = await this.pedidosService.obtenerPedidosDeUsuario(
				usuarioId,
				rol,
				estado,
				Number(page),
				Number(limit)
			);

			res.status(200).json(pedidos);
		} catch (error: any)
		{
			next(error);
		}
	};

	public actualizarEstadoPedido = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const rol = (req as any).user.rol === 'freelancer' ? 'freelancer' : 'cliente';
			const id = req.params.id as string;
			const { estado } = req.body;

			const pedido = await this.pedidosService.actualizarEstadoPedido(id, usuarioId, estado, rol);

			res.status(200).json({ data: pedido, message: 'Estado del pedido actualizado exitosamente' });
		} catch (error: any)
		{
			next(error);
		}
	};

	public obtenerPedidosPorGig = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const gigId = req.params.gigId as string;
			const { page, limit } = req.query as any;

			const pedidos = await this.pedidosService.obtenerPedidosPorGig(gigId, usuarioId, Number(page), Number(limit));

			res.status(200).json(pedidos);
		} catch (error: any)
		{
			next(error);
		}
	};

	public calificarPedido = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const id = req.params.id as string;
			const { puntuacion, detalle } = req.body;

			const pedido = await this.pedidosService.calificarPedido(id, usuarioId, puntuacion, detalle);

			res.status(200).json({ data: pedido, message: 'Pedido calificado exitosamente' });
		} catch (error: any)
		{
			next(error);
		}
	};

	public obtenerHistorialPedido = async (req: Request, res: Response, next: NextFunction): Promise<void> =>
	{
		try
		{
			const usuarioId = (req as any).user.id;
			const id = req.params.id as string;
			const { page, limit } = req.query as any;

			const historial = await this.pedidosService.obtenerHistorialPedido(id, usuarioId, Number(page), Number(limit));

			res.status(200).json(historial);
		} catch (error: any)
		{
			next(error);
		}
	};
}
