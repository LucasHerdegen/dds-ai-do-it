import type { Request, Response } from 'express';
import type { IPedidosService } from '../services/IPedidosService';

export class PedidosController
{
	constructor(private pedidosService: IPedidosService)
	{}

	public crearPedido = (req: Request, res: Response): void =>
	{
		const usuarioId = (req as any).user.id;
		const { gigId, paqueteId } = req.body;

		const pedido = this.pedidosService.crearPedido(usuarioId, gigId, paqueteId);

		res.status(201).json({ data: pedido });
	};

	public cancelarPedido = (req: Request, res: Response): void =>
	{
		const usuarioId = (req as any).user.id;
		const id = req.params.id as string;

		const pedido = this.pedidosService.cancelarPedido(id, usuarioId);

		res.status(200).json({ data: pedido, message: 'Pedido cancelado exitosamente' });
	};

	public obtenerPedidos = (req: Request, res: Response): void =>
	{
		const usuarioId = (req as any).user.id;
		const rol = (req as any).user.role === 'freelancer' ? 'freelancer' : 'cliente';

		const pedidos = this.pedidosService.obtenerPedidosDeUsuario(usuarioId, rol);

		res.status(200).json({ data: pedidos });
	};
}
