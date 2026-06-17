import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { Categoria } from '../../domain/Categoria';
import { NotFoundError } from '../../domain/errors/NotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { EstadoPedido } from '../../domain/EstadoPedido';
import { Gig } from '../../domain/Gig';
import { Paquete } from '../../domain/Paquete';
import { Pedido } from '../../domain/Pedido';
import { Usuario } from '../../domain/Usuario';
import { InMemoryPedidosRepository } from '../../repositories/InMemoryPedidosRepository';
import { PedidosService } from '../../services/PedidosService';

describe('PedidosService Unit Tests', () =>
{
	let pedidosService: PedidosService;
	let pedidosRepo: InMemoryPedidosRepository;

	// Mocks and test data
	let mockGigRepo: any;
	let mockPaqueteRepo: any;
	let mockUsuarioRepo: any;

	let cliente: Usuario;
	let freelancer: Usuario;
	let gig: Gig;
	let paquete: Paquete;
	let categoria: Categoria;

	beforeEach(() =>
	{
		// Arrange
		pedidosRepo = new InMemoryPedidosRepository();

		cliente = new Usuario('Cliente', 'Uno', 'cliente1@test.com', 'password123');
		freelancer = new Usuario('Freelancer', 'Dos', 'freelancer2@test.com', 'password123');
		categoria = new Categoria('Dev', 'Desarrollo');
		paquete = new Paquete('Basico', 'Desc', 100, 5);
		gig = new Gig('Gig Test', 'Desc', categoria, [paquete], [], freelancer);

		mockGigRepo = { buscarPorId: jest.fn() };
		mockPaqueteRepo = { buscarPorId: jest.fn() };
		mockUsuarioRepo = { buscarPorId: jest.fn() };

		pedidosService = new PedidosService(pedidosRepo, mockGigRepo, mockPaqueteRepo, mockUsuarioRepo);
	});

	it('debería crear un pedido exitosamente (Triple A)', () =>
	{
		// Arrange
		mockUsuarioRepo.buscarPorId.mockReturnValue(cliente);
		mockGigRepo.buscarPorId.mockReturnValue(gig);
		mockPaqueteRepo.buscarPorId.mockReturnValue(paquete);

		// Act
		const pedido = pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		// Assert
		expect(pedido).toBeInstanceOf(Pedido);
		expect(pedido.getCliente()).toBe(cliente);
		expect(pedido.getTotal()).toBe(100);
		expect(pedido.getEstado()).toBe(EstadoPedido.PENDIENTE);

		const guardado = pedidosRepo.buscarPorId(pedido.getId());
		expect(guardado).toBe(pedido);
	});

	it('debería fallar al crear pedido si el cliente no existe', () =>
	{
		// Arrange
		mockUsuarioRepo.buscarPorId.mockReturnValue(null);

		// Act & Assert
		expect(() =>
		{
			pedidosService.crearPedido('invalid-id', gig.getId(), paquete.getId());
		}).toThrow(NotFoundError);
	});

	it('debería cancelar un pedido si el usuario es el cliente y no está entregado', () =>
	{
		// Arrange
		mockUsuarioRepo.buscarPorId.mockReturnValue(cliente);
		mockGigRepo.buscarPorId.mockReturnValue(gig);
		mockPaqueteRepo.buscarPorId.mockReturnValue(paquete);

		const pedido = pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		// Act
		const pedidoCancelado = pedidosService.cancelarPedido(pedido.getId(), cliente.getId());

		// Assert
		expect(pedidoCancelado.getEstado()).toBe(EstadoPedido.CANCELADO);
		expect(pedidosRepo.buscarPorId(pedido.getId())?.getEstado()).toBe(EstadoPedido.CANCELADO);
	});

	it('no debería permitir cancelar un pedido si no es el cliente', () =>
	{
		// Arrange
		mockUsuarioRepo.buscarPorId.mockReturnValue(cliente);
		mockGigRepo.buscarPorId.mockReturnValue(gig);
		mockPaqueteRepo.buscarPorId.mockReturnValue(paquete);

		const pedido = pedidosService.crearPedido(cliente.getId(), gig.getId(), paquete.getId());

		// Act & Assert
		expect(() =>
		{
			pedidosService.cancelarPedido(pedido.getId(), freelancer.getId());
		}).toThrow(ValidationError);
	});
});
