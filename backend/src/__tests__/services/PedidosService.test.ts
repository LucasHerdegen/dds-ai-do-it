import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Categoria } from '../../domain/Categoria';
import { NotFoundError } from '../../domain/errors/NotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { EstadoPedido } from '../../domain/EstadoPedido';
import { Gig } from '../../domain/Gig';
import { Paquete } from '../../domain/Paquete';
import { Pedido } from '../../domain/Pedido';
import { Usuario } from '../../domain/Usuario';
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

		pedidosService = new PedidosService(pedidosRepo, mockGigRepo, mockUsuarioRepo, mockOpinionesRepo);
	});

	it('debería crear un pedido exitosamente (Triple A)', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		expect(pedido).toBeInstanceOf(Pedido);
		expect(pedido.getCliente()).toBe(cliente);
		expect(pedido.getTotal()).toBe(100);
		expect(pedido.getEstado()).toBe(EstadoPedido.PENDIENTE);

		const guardado = await pedidosRepo.buscarPorId(pedido.getId());
		expect(guardado).toBe(pedido);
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

		const pedidoCancelado = await pedidosService.cancelarPedido(pedido.getId(), cliente.getId());

		expect(pedidoCancelado.getEstado()).toBe(EstadoPedido.CANCELADO);

		const guardado = await pedidosRepo.buscarPorId(pedido.getId());
		expect(guardado?.getEstado()).toBe(EstadoPedido.CANCELADO);
	});

	it('debería permitir cancelar un pedido si el usuario es el freelancer', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		const pedidoCancelado = await pedidosService.cancelarPedido(pedido.getId(), freelancer.getId());

		expect(pedidoCancelado.getEstado()).toBe(EstadoPedido.CANCELADO);
	});

	it('no debería permitir cancelar un pedido si no es el cliente ni el freelancer', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());
		const otroUsuario = new Usuario('Otro', 'Usuario', 'otro@test.com', '123');

		await expect(pedidosService.cancelarPedido(pedido.getId(), otroUsuario.getId()))
			.rejects.toThrow(ValidationError);
	});

	it('debería permitir al freelancer actualizar el estado a CONFIRMADO o EN_REVISION', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		await pedidosService.actualizarEstadoPedido(
			pedido.getId(),
			freelancer.getId(),
			EstadoPedido.CONFIRMADO,
			'freelancer'
		);
		expect(pedido.getEstado()).toBe(EstadoPedido.CONFIRMADO);

		await pedidosService.actualizarEstadoPedido(
			pedido.getId(),
			freelancer.getId(),
			EstadoPedido.EN_REVISION,
			'freelancer'
		);
		expect(pedido.getEstado()).toBe(EstadoPedido.EN_REVISION);
	});

	it('no debería permitir al freelancer actualizar a ENTREGADO', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		await expect(
			pedidosService.actualizarEstadoPedido(pedido.getId(), freelancer.getId(), EstadoPedido.ENTREGADO, 'freelancer')
		)
			.rejects.toThrow(ValidationError);
	});

	it('debería devolver solo los pedidos de un gig particular para el freelancer', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido1 = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		const gig2 = new Gig('Otro Gig', 'Desc', categoria, [paquete], [], freelancer);
		mockGigRepo.buscarPorId.mockResolvedValue(gig2);
		const pedido2 = await pedidosService.crearPedido(cliente.getId(), gig2.getId(), paquete.getId());

		mockGigRepo.buscarPorId.mockResolvedValue(gig);
		const pedidosDelGig = await pedidosService.obtenerPedidosPorGig(gig.getId(), freelancer.getId());

		expect(pedidosDelGig.length).toBe(1);
		expect(pedidosDelGig[0].getId()).toBe(pedido1.getId());
	});

	it('debería permitir calificar un pedido en estado ENTREGADO', async () =>
	{
		mockUsuarioRepo.buscarPorId.mockResolvedValue(cliente);
		mockGigRepo.buscarPorId.mockResolvedValue(gig);

		const pedido = await pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		// Forzamos estado a entregado para la prueba
		pedido.actualizarEstado(EstadoPedido.ENTREGADO);
		await pedidosRepo.guardar(pedido);

		const calificado = await pedidosService.calificarPedido(pedido.getId(), cliente.getId(), 5, 'Excelente trabajo');

		expect(calificado.getPuntuacion()).toBe(5);
		expect(mockOpinionesRepo.guardar).toHaveBeenCalled();
	});
});
