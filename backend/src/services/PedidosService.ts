import { CambioEstadoPedido } from '../domain/CambioEstadoPedido';
import { NotFoundError } from '../domain/errors/NotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import { EstadoPedido } from '../domain/EstadoPedido';
import { Opinion } from '../domain/Opinion';
import { Pedido } from '../domain/Pedido';
import type { CambioEstadoResponseDTO } from '../dtos/CambioEstadoDTOs';
import { paginateArray, type PaginatedResponse } from '../dtos/CommonDTOs';
import type { PedidoResponseDTO } from '../dtos/PedidoDTOs';
import { CambioEstadoMapper } from '../mappers/CambioEstadoMapper';
import { PedidoMapper } from '../mappers/PedidoMapper';
import type { ICambiosEstadoRepository } from '../repositories/ICambiosEstadoRepository';
import type { IGigsRepository } from '../repositories/IGigsRepository';
import type { IOpinionesRepository } from '../repositories/IOpinionesRepository';
import type { IPedidosRepository } from '../repositories/IPedidosRepository';
import type { IUsuariosRepository } from '../repositories/IUsuariosRepository';
import type { IPedidosService } from './IPedidosService';

export class PedidosService implements IPedidosService
{
	constructor(
		private readonly pedidosRepository: IPedidosRepository,
		private readonly gigsRepository: IGigsRepository,
		private readonly usuariosRepository: IUsuariosRepository,
		private readonly opinionesRepository: IOpinionesRepository,
		private readonly cambiosEstadoRepository: ICambiosEstadoRepository
	)
	{}

	public crearPedido = async (clienteId: string, gigId: string, paqueteId: string): Promise<PedidoResponseDTO> =>
	{
		const [cliente, gig] = await Promise.all([
			this.usuariosRepository.buscarPorId(clienteId),
			this.gigsRepository.buscarPorId(gigId)
		]);

		if (!cliente) throw new NotFoundError('Cliente no encontrado');
		if (!gig) throw new NotFoundError('Gig no encontrado');

		const paquete = gig.getPaquetes().find(p => p.getId() === paqueteId);
		if (!paquete) throw new NotFoundError('Paquete no encontrado en el gig');

		const pedidosExistentes = await this.pedidosRepository.buscarPorCliente(clienteId);
		const yaComprado = pedidosExistentes.some(
			p => p.getPaquete().getId() === paqueteId && 
			(p.getEstado() === EstadoPedido.PENDIENTE || p.getEstado() === EstadoPedido.CONFIRMADO || p.getEstado() === EstadoPedido.EN_REVISION)
		);
		if (yaComprado) {
			throw new ValidationError('Ya tienes un pedido activo para este paquete');
		}

		const pedido = new Pedido(cliente, gig, paquete);
		await this.pedidosRepository.guardar(pedido);

		const cambio = new CambioEstadoPedido(pedido, EstadoPedido.PENDIENTE, cliente);
		await this.cambiosEstadoRepository.guardar(cambio);

		return PedidoMapper.toDTO(pedido);
	};

	public cancelarPedido = async (pedidoId: string, usuarioId: string): Promise<PedidoResponseDTO> =>
	{
		const pedido = await this.pedidosRepository.buscarPorId(pedidoId);
		if (!pedido) throw new NotFoundError('Pedido no encontrado');

		const esCliente = pedido.getCliente().getId() === usuarioId;
		const esFreelancer = pedido.getGig().getVendedor().getId() === usuarioId;

		if (!esCliente && !esFreelancer) throw new ValidationError('No tienes permisos para cancelar este pedido');

		const usuario = await this.usuariosRepository.buscarPorId(usuarioId);
		if (!usuario) throw new NotFoundError('Usuario no encontrado');

		pedido.actualizarEstado(EstadoPedido.CANCELADO);
		await this.pedidosRepository.guardar(pedido);

		const cambio = new CambioEstadoPedido(pedido, EstadoPedido.CANCELADO, usuario);
		await this.cambiosEstadoRepository.guardar(cambio);

		return PedidoMapper.toDTO(pedido);
	};

	public obtenerPedidosDeUsuario = async (
		usuarioId: string,
		rol: 'cliente' | 'freelancer',
		estado?: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<PedidoResponseDTO>> =>
	{
		let pedidos = rol === 'cliente'
			? await this.pedidosRepository.buscarPorCliente(usuarioId)
			: await this.pedidosRepository.buscarPorFreelancer(usuarioId);

		if (estado) {
			pedidos = pedidos.filter(p => p.getEstado() === estado);
		}

		const pedidosDTO = pedidos.map(PedidoMapper.toDTO);
		return paginateArray(pedidosDTO, page, limit);
	};

	public obtenerPedidosPorGig = async (
		gigId: string,
		usuarioId: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<PedidoResponseDTO>> =>
	{
		const gig = await this.gigsRepository.buscarPorId(gigId);
		if (!gig) throw new NotFoundError('Gig no encontrado');

		if (gig.getVendedor().getId() !== usuarioId)
			throw new ValidationError('Solo el dueño del gig puede ver sus pedidos');

		const pedidosFreelancer = await this.pedidosRepository.buscarPorFreelancer(usuarioId);

		const pedidosDTO = pedidosFreelancer
			.filter(p => p.getGig().getId() === gigId)
			.map(PedidoMapper.toDTO);
			
		return paginateArray(pedidosDTO, page, limit);
	};

	public actualizarEstadoPedido = async (
		pedidoId: string,
		usuarioId: string,
		nuevoEstado: EstadoPedido,
		rol: 'cliente' | 'freelancer'
	): Promise<PedidoResponseDTO> =>
	{
		const pedido = await this.pedidosRepository.buscarPorId(pedidoId);
		if (!pedido) throw new NotFoundError('Pedido no encontrado');

		const esFreelancer = pedido.getGig().getVendedor().getId() === usuarioId;
		const esCliente = pedido.getCliente().getId() === usuarioId;

		if (rol === 'freelancer')
		{
			if (!esFreelancer) throw new ValidationError('No tienes permisos sobre este pedido');

			if (
				nuevoEstado !== EstadoPedido.CONFIRMADO && nuevoEstado !== EstadoPedido.EN_REVISION
				&& nuevoEstado !== EstadoPedido.CANCELADO
			)
				throw new ValidationError('El freelancer solo puede transicionar a CONFIRMADO, EN_REVISION o CANCELADO');
		} else if (rol === 'cliente')
		{
			if (!esCliente) throw new ValidationError('No tienes permisos sobre este pedido');

			if (nuevoEstado !== EstadoPedido.ENTREGADO && nuevoEstado !== EstadoPedido.CANCELADO)
				throw new ValidationError('El cliente solo puede transicionar a ENTREGADO o CANCELADO');
		}

		const usuario = await this.usuariosRepository.buscarPorId(usuarioId);
		if (!usuario) throw new NotFoundError('Usuario no encontrado');

		pedido.actualizarEstado(nuevoEstado);
		await this.pedidosRepository.guardar(pedido);

		const cambio = new CambioEstadoPedido(pedido, nuevoEstado, usuario);
		await this.cambiosEstadoRepository.guardar(cambio);

		return PedidoMapper.toDTO(pedido);
	};

	public calificarPedido = async (
		pedidoId: string,
		usuarioId: string,
		puntuacion: number,
		detalle: string
	): Promise<PedidoResponseDTO> =>
	{
		const pedido = await this.pedidosRepository.buscarPorId(pedidoId);
		if (!pedido) throw new NotFoundError('Pedido no encontrado');

		if (pedido.getCliente().getId() !== usuarioId)
			throw new ValidationError('Solo el cliente del pedido puede calificarlo');
		if (pedido.getEstado() !== EstadoPedido.ENTREGADO)
			throw new ValidationError('Solo se pueden calificar pedidos en estado ENTREGADO');
		if (pedido.getPuntuacion() > 0) throw new ValidationError('Este pedido ya ha sido calificado previamente');

		pedido.calificar(puntuacion);
		await this.pedidosRepository.guardar(pedido);

		const opinion = new Opinion(pedido.getCliente(), pedido.getGig(), detalle, puntuacion);
		await this.opinionesRepository.guardar(opinion);

		return PedidoMapper.toDTO(pedido);
	};

	public obtenerHistorialPedido = async (
		pedidoId: string,
		usuarioId: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<CambioEstadoResponseDTO>> =>
	{
		const pedido = await this.pedidosRepository.buscarPorId(pedidoId);
		if (!pedido) throw new NotFoundError('Pedido no encontrado');

		const esCliente = pedido.getCliente().getId() === usuarioId;
		const esFreelancer = pedido.getGig().getVendedor().getId() === usuarioId;

		if (!esCliente && !esFreelancer)
			throw new ValidationError('No tienes permisos para ver el historial de este pedido');

		const cambios = await this.cambiosEstadoRepository.buscarPorPedido(pedidoId);
		const cambiosDTO = cambios.map(CambioEstadoMapper.toDTO);
		
		return paginateArray(cambiosDTO, page, limit);
	};
}
