import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { CambioEstadoPedido } from '../../domain/CambioEstadoPedido';
import { Categoria } from '../../domain/Categoria';
import { NotFoundError } from '../../domain/errors/NotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { EstadoPedido } from '../../domain/EstadoPedido';
import { Gig } from '../../domain/Gig';
import { Paquete } from '../../domain/Paquete';
import { Pedido } from '../../domain/Pedido';
import { Usuario } from '../../domain/Usuario';
import type { ICambiosEstadoRepository } from '../../repositories/ICambiosEstadoRepository';
import type { IGigsRepository } from '../../repositories/IGigsRepository';
import { InMemoryPedidosRepository } from '../../repositories/InMemoryPedidosRepository';
import type { IOpinionesRepository } from '../../repositories/IOpinionesRepository';
import type { IUsuariosRepository } from '../../repositories/IUsuariosRepository';
import { PedidosService } from '../../services/PedidosService';

describe('PedidosService Unit Tests', () =>
{
	let pedidosService: PedidosService;
	let pedidosRepo: InMemoryPedidosRepository;

	let mockGigRepo: jest.Mocked<IGigsRepository>;
	let mockUsuarioRepo: jest.Mocked<IUsuariosRepository>;
	let mockOpinionesRepo: jest.Mocked<IOpinionesRepository>;
	let mockCambiosEstadoRepo: jest.Mocked<ICambiosEstadoRepository>;

	let cliente: Usuario;
	let freelancer: Usuario;
	let gig: Gig;
	let paquete: Paquete;
	let categoria: Categoria;

	beforeEach(() =>
	{
		pedidosRepo = new InMemoryPedidosRepository();

		cliente = new Usuario('Cliente', 'Uno', 'cliente1@test.com', 'password123');
		freelancer = new Usuario('Freelancer', 'Dos', 'freelancer2@test.com', 'password123');
		categoria = new Categoria('Dev', 'Desarrollo');
		paquete = new Paquete('Basico', 'Desc', 100, 5);
		gig = new Gig('Gig Test', 'Desc', categoria, [paquete], [], freelancer);

		mockGigRepo = {
			buscarTodos: jest.fn(),
			buscarPorCategoria: jest.fn(),
			buscarPorId: jest.fn(),
			buscarPorVendedor: jest.fn(),
			guardar: jest.fn(),
			actualizar: jest.fn(),
			eliminar: jest.fn()
		};

		mockUsuarioRepo = {
			guardar: jest.fn(),
			buscarPorEmail: jest.fn(),
			buscarPorId: jest.fn()
		};

		mockOpinionesRepo = {
			guardar: jest.fn(),
			buscarPorGig: jest.fn()
		};

		mockCambiosEstadoRepo = {
			guardar: jest.fn(),
			buscarPorPedido: jest.fn()
		};

		pedidosService = new PedidosService(
			pedidosRepo,
			mockGigRepo,
			mockUsuarioRepo,
			mockOpinionesRepo,
			mockCambiosEstadoRepo
		);
	});

	it('debería crear un pedido exitosamente (Triple A)', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		expect(pedido.id).toBeDefined();
		expect(pedido.cliente.id).toBe(cliente.getId());
		expect(pedido.total).toBe(100);
		expect(pedido.estado).toBe(EstadoPedido.PENDIENTE);

		const guardado = await pedidosRepo.buscarPorId(pedido.id);
		expect(guardado).toBeDefined();
		expect(guardado?.getId()).toBe(pedido.id);
	});

	it('debería fallar al crear pedido si el cliente no existe', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(null);

		await expect(pedidosService.crearPedido('invalid-id', gig.getId(), paquete.getId()))
			.rejects.toThrow(NotFoundError);
	});

	it('debería fallar al crear pedido si el paquete no existe en el gig', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		await expect(pedidosService.crearPedido(cliente.getId(), gig.getId(), 'invalid-paquete'))
			.rejects.toThrow(NotFoundError);
	});

	it('debería cancelar un pedido si el usuario es el cliente y no está entregado', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		const pedidoCancelado = await pedidosService.cancelarPedido(pedido.id, cliente.getId());

		expect(pedidoCancelado.estado).toBe(EstadoPedido.CANCELADO);

		const guardado = await pedidosRepo.buscarPorId(pedido.id);
		expect(guardado?.getEstado()).toBe(EstadoPedido.CANCELADO);
	});

	it('debería permitir cancelar un pedido si el usuario es el freelancer', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		const pedidoCancelado = await pedidosService.cancelarPedido(pedido.id, freelancer.getId());

		expect(pedidoCancelado.estado).toBe(EstadoPedido.CANCELADO);
	});

	it('no debería permitir cancelar un pedido si no es el cliente ni el freelancer', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());
		const otroUsuario = new Usuario('Otro', 'Usuario', 'otro@test.com', '123');

		await expect(pedidosService.cancelarPedido(pedido.id, otroUsuario.getId()))
			.rejects.toThrow(ValidationError);
	});

	it('debería permitir al freelancer actualizar el estado a CONFIRMADO o EN_REVISION', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		const p1 = await pedidosService.actualizarEstadoPedido(
			pedido.id,
			freelancer.getId(),
			EstadoPedido.CONFIRMADO,
			'freelancer'
		);
		expect(p1.estado).toBe(EstadoPedido.CONFIRMADO);

		const p2 = await pedidosService.actualizarEstadoPedido(
			pedido.id,
			freelancer.getId(),
			EstadoPedido.EN_REVISION,
			'freelancer'
		);
		expect(p2.estado).toBe(EstadoPedido.EN_REVISION);
	});

	it('no debería permitir al freelancer actualizar a ENTREGADO', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		await expect(
			pedidosService.actualizarEstadoPedido(pedido.id, freelancer.getId(), EstadoPedido.ENTREGADO, 'freelancer')
		)
			.rejects.toThrow(ValidationError);
	});

	it('debería devolver solo los pedidos de un gig particular para el freelancer', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido1 = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		const paquete2 = new Paquete('Pro', 'Desc', 200, 10);
		const gig2 = new Gig('Otro Gig', 'Desc', categoria, [paquete2], [], freelancer);
		mockGigRepo.buscarPorId.mockResolvedValue(gig2);
		const pedido2 = await pedidosService.crearPedido(cliente.getId(), gig2.getId(), paquete2.getId());

		mockGigRepo.buscarPorId.mockResolvedValue(gig);
		const pedidosDelGig = await pedidosService.obtenerPedidosPorGig(gig.getId(), freelancer.getId());

		expect(pedidosDelGig.data.length).toBe(1);
		expect(pedidosDelGig.data[0].id).toBe(pedido1.id);
	});

	it('debería permitir calificar un pedido en estado ENTREGADO', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		// Forzamos estado a entregado para la prueba
		const guardado = await pedidosRepo.buscarPorId(pedido.id);
		guardado?.actualizarEstado(EstadoPedido.ENTREGADO);
		await pedidosRepo.guardar(guardado!);

		const calificado = await pedidosService.calificarPedido(pedido.id, cliente.getId(), 5, 'Excelente trabajo');

		expect(calificado.puntuacion).toBe(5);
		expect(mockOpinionesRepo.guardar).toHaveBeenCalled();
	});

	it('debería devolver el historial de estados de un pedido', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedidoDTO = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());
		const pedidoDominio = await pedidosRepo.buscarPorId(pedidoDTO.id);

		const cambio1 = new CambioEstadoPedido(pedidoDominio as any, EstadoPedido.PENDIENTE, cliente);
		const cambio2 = new CambioEstadoPedido(pedidoDominio as any, EstadoPedido.CONFIRMADO, freelancer);

		mockCambiosEstadoRepo.buscarPorPedido.mockResolvedValue([cambio1, cambio2]);

		const historial = await pedidosService.obtenerHistorialPedido(pedidoDTO.id, cliente.getId());

		expect(historial.data.length).toBe(2);
		expect(historial.data[0].estado).toBe(EstadoPedido.PENDIENTE);
		expect(historial.data[1].estado).toBe(EstadoPedido.CONFIRMADO);
	});
});
