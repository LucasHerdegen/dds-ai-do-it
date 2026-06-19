/// <reference types="jest" />
import { jest } from '@jest/globals';
import express from 'express';
import { GigsController } from '../../controllers/GigsController';
import type { IGigsService } from '../../services/IGigsService';

describe('GigsController', () =>
{
	let gigsController: GigsController;
	let gigsServiceMock: jest.Mocked<IGigsService>;
	let mockReq: Partial<express.Request>;
	let mockRes: Partial<express.Response>;
	let next: jest.Mock;

	beforeEach(() =>
	{
		gigsServiceMock = {
			buscarGigs: jest.fn(),
			buscarPorVendedor: jest.fn(),
			crearGig: jest.fn(),
			actualizarGig: jest.fn(),
			eliminarGig: jest.fn()
		};
		gigsController = new GigsController(gigsServiceMock);

		mockRes = {
			status: jest.fn<any>().mockReturnThis(),
			json: jest.fn<any>(),
			send: jest.fn<any>()
		};
		next = jest.fn();
	});

	it('debería retornar 200 y una lista de gigs paginada con params válidos', async () =>
	{
		mockReq = {
			query: {
				page: '1',
				limit: '10',
				ordenDireccion: 'asc'
			}
		};

		const mockResponse = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
		gigsServiceMock.buscarGigs.mockResolvedValue(mockResponse);

		await gigsController.buscarGigs(mockReq as express.Request, mockRes as express.Response, next);

		expect(mockRes.status).toHaveBeenCalledWith(200);
		expect(mockRes.json).toHaveBeenCalledWith(mockResponse);
	});

	it('debería retornar 201 al crear un gig', async () =>
	{
		mockReq = {
			body: {
				nombre: 'Gig Test',
				descripcion: 'Desc',
				categoriaId: '123e4567-e89b-12d3-a456-426614174000',
				vendedorId: '123e4567-e89b-12d3-a456-426614174001',
				multimedia: ['http://test.com/img.jpg'],
				paquetes: [
					{
						nombre: 'Basico',
						descripcion: 'D',
						precio: 10,
						diasEntrega: 1
					}
				]
			}
		};

		const mockResult = { id: 'gig1', nombre: 'Gig Test' } as any;
		gigsServiceMock.crearGig.mockResolvedValue(mockResult);

		await gigsController.crearGig(mockReq as express.Request, mockRes as express.Response, next);

		expect(mockRes.status).toHaveBeenCalledWith(201);
		expect(mockRes.json).toHaveBeenCalledWith(mockResult);
	});

	it('debería llamar a next con error si falla validación al crear', async () =>
	{
		mockReq = {
			body: {
				nombre: '' // Invalido
			}
		};

		await gigsController.crearGig(mockReq as express.Request, mockRes as express.Response, next);

		expect(next).toHaveBeenCalled();
	});

	it('debería retornar 200 al actualizar un gig', async () =>
	{
		mockReq = {
			params: { id: '123e4567-e89b-12d3-a456-426614174002' },
			body: { nombre: 'Update' }
		};

		const mockResult = { id: '123e4567-e89b-12d3-a456-426614174002', nombre: 'Update' } as any;
		gigsServiceMock.actualizarGig.mockResolvedValue(mockResult);

		await gigsController.actualizarGig(mockReq as express.Request, mockRes as express.Response, next);

		expect(mockRes.status).toHaveBeenCalledWith(200);
		expect(mockRes.json).toHaveBeenCalledWith(mockResult);
	});

	it('debería retornar 204 al eliminar un gig', async () =>
	{
		mockReq = {
			params: { id: '123e4567-e89b-12d3-a456-426614174002' }
		};

		gigsServiceMock.eliminarGig.mockResolvedValue(undefined);

		await gigsController.eliminarGig(mockReq as express.Request, mockRes as express.Response, next);

		expect(mockRes.status).toHaveBeenCalledWith(204);
		expect(mockRes.send).toHaveBeenCalled();
	});

	it('debería retornar 200 y la lista de gigs de un vendedor', async () =>
	{
		mockReq = {
			params: { vendedorId: '123e4567-e89b-12d3-a456-426614174003' },
			query: {}
		};

		gigsServiceMock.buscarPorVendedor.mockResolvedValue([]);

		await gigsController.buscarPorVendedor(mockReq as express.Request, mockRes as express.Response, next);

		expect(mockRes.status).toHaveBeenCalledWith(200);
		expect(mockRes.json).toHaveBeenCalledWith([]);
	});
});
