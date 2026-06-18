/// <reference types="jest" />
import { jest } from '@jest/globals';
import { Categoria } from '../../domain/Categoria';
import { Gig } from '../../domain/Gig';
import { Usuario } from '../../domain/Usuario';
import type { ICategoriasRepository } from '../../repositories/ICategoriasRepository';
import type { IGigsRepository } from '../../repositories/IGigsRepository';
import type { IOpinionesRepository } from '../../repositories/IOpinionesRepository';
import type { IUsuariosRepository } from '../../repositories/IUsuariosRepository';
import { GigsService } from '../../services/GigsService';

describe('GigsService', () =>
{
	let gigsService: GigsService;
	let gigsRepositoryMock: jest.Mocked<IGigsRepository>;
	let opinionesRepositoryMock: jest.Mocked<IOpinionesRepository>;
	let categoriasRepositoryMock: jest.Mocked<ICategoriasRepository>;
	let usuariosRepositoryMock: jest.Mocked<IUsuariosRepository>;

	beforeEach(() =>
	{
		gigsRepositoryMock = {
			buscarTodos: jest.fn(),
			buscarPorCategoria: jest.fn(),
			buscarPorId: jest.fn(),
			buscarPorVendedor: jest.fn(),
			guardar: jest.fn(),
			actualizar: jest.fn(),
			eliminar: jest.fn()
		};

		opinionesRepositoryMock = {
			buscarPorGig: jest.fn(),
			guardar: jest.fn()
		};

		categoriasRepositoryMock = {
			buscarTodas: jest.fn(),
			buscarPorId: jest.fn()
		};

		usuariosRepositoryMock = {
			guardar: jest.fn(),
			buscarPorEmail: jest.fn(),
			buscarPorId: jest.fn()
		};

		gigsService = new GigsService(
			gigsRepositoryMock,
			opinionesRepositoryMock,
			categoriasRepositoryMock,
			usuariosRepositoryMock
		);
	});

	it('debería devolver una lista paginada de gigs filtrada por texto', async () =>
	{
		const categoria = new Categoria('Test Cat', 'Desc');
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'password123');
		const gig1 = new Gig('Desarrollo Web', 'Hago paginas web', categoria, [], [], vendedor);
		const gig2 = new Gig('Diseño Gráfico', 'Hago logos', categoria, [], [], vendedor);

		gigsRepositoryMock.buscarTodos.mockResolvedValue([gig1, gig2]);
		opinionesRepositoryMock.buscarPorGig.mockResolvedValue([]);

		const result = await gigsService.buscarGigs({ query: 'web', page: 1, limit: 10, ordenDireccion: 'desc' });

		expect(result.data).toHaveLength(1);
		expect(result.data[0].nombre).toBe('Desarrollo Web');
		expect(result.total).toBe(1);
		expect(result.page).toBe(1);
	});

	it('debería crear un gig correctamente', async () =>
	{
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'pwd');
		const categoria = new Categoria('Test', 'Desc');

		usuariosRepositoryMock.buscarPorId.mockResolvedValue(vendedor);
		categoriasRepositoryMock.buscarPorId.mockResolvedValue(categoria);
		gigsRepositoryMock.guardar.mockResolvedValue(undefined);
		opinionesRepositoryMock.buscarPorGig.mockResolvedValue([]);

		const dto = {
			nombre: 'Nuevo Gig',
			descripcion: 'Desc',
			categoriaId: categoria.getId(),
			paquetes: [{ nombre: 'Basico', descripcion: 'D', precio: 10, diasEntrega: 1 }],
			multimedia: ['url1'],
			vendedorId: vendedor.getId()
		};

		const result = await gigsService.crearGig(dto);

		expect(result.nombre).toBe('Nuevo Gig');
		expect(gigsRepositoryMock.guardar).toHaveBeenCalled();
	});

	it('debería actualizar un gig correctamente', async () =>
	{
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'pwd');
		const categoria = new Categoria('Test', 'Desc');
		const gig = new Gig('Antiguo', 'Desc', categoria, [], [], vendedor);

		gigsRepositoryMock.buscarPorId.mockResolvedValue(gig);
		gigsRepositoryMock.actualizar.mockResolvedValue(undefined);
		opinionesRepositoryMock.buscarPorGig.mockResolvedValue([]);

		const result = await gigsService.actualizarGig(gig.getId(), { nombre: 'Nuevo Nombre' });

		expect(result.nombre).toBe('Nuevo Nombre');
		expect(gigsRepositoryMock.actualizar).toHaveBeenCalled();
	});

	it('debería eliminar un gig correctamente', async () =>
	{
		const vendedor = new Usuario('Test', 'User', 'test@test.com', 'pwd');
		const categoria = new Categoria('Test', 'Desc');
		const gig = new Gig('Eliminar', 'Desc', categoria, [], [], vendedor);

		gigsRepositoryMock.buscarPorId.mockResolvedValue(gig);
		gigsRepositoryMock.eliminar.mockResolvedValue(undefined);

		await gigsService.eliminarGig(gig.getId());

		expect(gigsRepositoryMock.eliminar).toHaveBeenCalledWith(gig.getId());
	});
});
