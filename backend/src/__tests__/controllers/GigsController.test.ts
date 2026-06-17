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

	beforeEach(() =>
	{
		gigsServiceMock = {
			buscarGigs: jest.fn()
		};
		gigsController = new GigsController(gigsServiceMock);

		mockRes = {
			status: jest.fn().mockReturnThis(),
			json: jest.fn()
		};
	});

	it('debería retornar 200 y una lista de gigs paginada con params válidos', async () =>
	{
		// Arrange
		mockReq = {
			query: {
				page: '1',
				limit: '10',
				ordenDireccion: 'asc'
			}
		};

		const mockResponse = { data: [], total: 0, page: 1, limit: 10, totalPages: 0 };
		gigsServiceMock.buscarGigs.mockResolvedValue(mockResponse);

		const next = jest.fn();

		// Act
		await gigsController.buscarGigs(mockReq as express.Request, mockRes as express.Response, next);

		// Assert
		expect(mockRes.status).toHaveBeenCalledWith(200);
		expect(mockRes.json).toHaveBeenCalledWith(mockResponse);
		expect(gigsServiceMock.buscarGigs).toHaveBeenCalledWith({
			page: 1,
			limit: 10,
			ordenDireccion: 'asc'
		});
	});

	it('debería llamar a next() con un error si los params de query son inválidos', async () =>
	{
		// Arrange
		mockReq = {
			query: {
				page: '-1' // Inválido
			}
		};
		const next = jest.fn();

		// Act
		await gigsController.buscarGigs(mockReq as express.Request, mockRes as express.Response, next);

		// Assert
		expect(next).toHaveBeenCalled();
		expect(next.mock.calls[0][0]).toBeInstanceOf(Error);
	});
});
