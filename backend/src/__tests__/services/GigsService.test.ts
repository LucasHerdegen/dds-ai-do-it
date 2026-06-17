/// <reference types="jest" />
import { jest } from '@jest/globals';
import { GigsService } from '../../services/GigsService';
import type { IGigsRepository } from '../../repositories/IGigsRepository';
import type { IOpinionesRepository } from '../../repositories/IOpinionesRepository';
import { Gig } from '../../domain/Gig';
import { Categoria } from '../../domain/Categoria';
import { Usuario } from '../../domain/Usuario';
import { Paquete } from '../../domain/Paquete';
import { Opinion } from '../../domain/Opinion';

describe('GigsService', () =>
{
	let gigsService: GigsService;
	let gigsRepositoryMock: jest.Mocked<IGigsRepository>;
	let opinionesRepositoryMock: jest.Mocked<IOpinionesRepository>;

	beforeEach(() =>
	{
		gigsRepositoryMock = {
			buscarTodos: jest.fn(),
			buscarPorCategoria: jest.fn(),
			buscarPorId: jest.fn()
		};

		opinionesRepositoryMock = {
			buscarPorGig: jest.fn()
		};

		gigsService = new GigsService(gigsRepositoryMock, opinionesRepositoryMock);
	});

	it('debería devolver una lista paginada de gigs filtrada por texto', async () =>
	{
		// Arrange
		const categoria = new Categoria('Test Cat', 'Desc');
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'password123');
		const gig1 = new Gig('Desarrollo Web', 'Hago paginas web', categoria, [], [], vendedor);
		const gig2 = new Gig('Diseño Gráfico', 'Hago logos', categoria, [], [], vendedor);
		
		gigsRepositoryMock.buscarTodos.mockResolvedValue([gig1, gig2]);
		opinionesRepositoryMock.buscarPorGig.mockResolvedValue([]);

		// Act
		const result = await gigsService.buscarGigs({ query: 'web', page: 1, limit: 10, ordenDireccion: 'desc' });

		// Assert
		expect(result.data).toHaveLength(1);
		expect(result.data[0].nombre).toBe('Desarrollo Web');
		expect(result.total).toBe(1);
		expect(result.page).toBe(1);
	});

	it('debería ordenar los gigs por precio ascendente', async () =>
	{
		// Arrange
		const categoria = new Categoria('Test Cat', 'Desc');
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'password123');
		const paqueteBarato = new Paquete('Básico', '1', 10, 1);
		const paqueteCaro = new Paquete('Pro', '1', 100, 1);
		
		const gigBarato = new Gig('Gig Barato', 'Desc', categoria, [paqueteBarato], [], vendedor);
		const gigCaro = new Gig('Gig Caro', 'Desc', categoria, [paqueteCaro], [], vendedor);
		
		gigsRepositoryMock.buscarTodos.mockResolvedValue([gigCaro, gigBarato]); // desordenados
		opinionesRepositoryMock.buscarPorGig.mockResolvedValue([]);

		// Act
		const result = await gigsService.buscarGigs({ ordenarPor: 'precio', ordenDireccion: 'asc', page: 1, limit: 10 });

		// Assert
		expect(result.data[0].nombre).toBe('Gig Barato');
		expect(result.data[1].nombre).toBe('Gig Caro');
	});

	it('debería ordenar los gigs por puntaje descendente', async () =>
	{
		// Arrange
		const categoria = new Categoria('Test Cat', 'Desc');
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'password123');
		
		const gigMalo = new Gig('Gig Malo', 'Desc', categoria, [], [], vendedor);
		const gigBueno = new Gig('Gig Bueno', 'Desc', categoria, [], [], vendedor);
		
		const opinionMala = new Opinion(vendedor, gigMalo, 'Malo', 1);
		const opinionBuena = new Opinion(vendedor, gigBueno, 'Bueno', 5);

		gigsRepositoryMock.buscarTodos.mockResolvedValue([gigMalo, gigBueno]);
		
		opinionesRepositoryMock.buscarPorGig.mockImplementation(async (gigId) =>
		{
			if (gigId === gigMalo.getId()) return [opinionMala];
			if (gigId === gigBueno.getId()) return [opinionBuena];
			return [];
		});

		// Act
		const result = await gigsService.buscarGigs({ ordenarPor: 'puntaje', ordenDireccion: 'desc', page: 1, limit: 10 });

		// Assert
		expect(result.data[0].nombre).toBe('Gig Bueno');
		expect(result.data[0].puntajePromedio).toBe(5);
		expect(result.data[1].nombre).toBe('Gig Malo');
		expect(result.data[1].puntajePromedio).toBe(1);
	});
});
