import { jest, describe, it, expect, beforeEach } from '@jest/globals';
import type { Request, Response, NextFunction } from 'express';
import { UsuariosController } from '../../../src/controllers/UsuariosController';
import type { IUsuariosService } from '../../../src/services/IUsuariosService';
import { UserAlreadyExistsError, InvalidCredentialsError } from '../../../src/domain/errors/AuthErrors';

describe('UsuariosController', () =>
{
	let mockUsuariosService: jest.Mocked<IUsuariosService>;
	let usuariosController: UsuariosController;
	let req: Partial<Request>;
	let res: Partial<Response>;
	let next: jest.Mock;

	beforeEach(() =>
	{
		mockUsuariosService = {
			registrarUsuario: jest.fn<any>(),
			loginUsuario: jest.fn<any>()
		};
		usuariosController = new UsuariosController(mockUsuariosService);

		res = {
			status: jest.fn().mockReturnThis() as any,
			json: jest.fn() as any
		};
		next = jest.fn();
	});

	describe('register', () =>
	{
		it('deberia registrar usuario y devolver 201', async () =>
		{
			// Arrange
			req = {
				body: {
					nombre: 'Test',
					apellido: 'User',
					email: 'test@test.com',
					password: 'password123'
				}
			};
			mockUsuariosService.registrarUsuario.mockResolvedValue({ token: 'fakeToken' });

			// Act
			await usuariosController.register(req as Request, res as Response, next as NextFunction);

			// Assert
			expect(res.status).toHaveBeenCalledWith(201);
			expect(res.json).toHaveBeenCalledWith({ token: 'fakeToken' });
		});

		it('deberia llamar a next con error si el usuario ya existe', async () =>
		{
			// Arrange
			req = {
				body: {
					email: 'test@test.com'
				}
			};
			const error = new UserAlreadyExistsError('test@test.com');
			mockUsuariosService.registrarUsuario.mockRejectedValue(error);

			// Act
			await usuariosController.register(req as Request, res as Response, next as NextFunction);

			// Assert
			expect(next).toHaveBeenCalledWith(error);
		});
	});

	describe('login', () =>
	{
		it('deberia loguear usuario y devolver 200', async () =>
		{
			// Arrange
			req = {
				body: {
					email: 'test@test.com',
					password: 'password123'
				}
			};
			mockUsuariosService.loginUsuario.mockResolvedValue({ token: 'fakeToken' });

			// Act
			await usuariosController.login(req as Request, res as Response, next as NextFunction);

			// Assert
			expect(res.status).toHaveBeenCalledWith(200);
			expect(res.json).toHaveBeenCalledWith({ token: 'fakeToken' });
		});

		it('deberia llamar a next con error si las credenciales son invalidas', async () =>
		{
			// Arrange
			req = {
				body: {
					email: 'test@test.com',
					password: 'wrong'
				}
			};
			const error = new InvalidCredentialsError();
			mockUsuariosService.loginUsuario.mockRejectedValue(error);

			// Act
			await usuariosController.login(req as Request, res as Response, next as NextFunction);

			// Assert
			expect(next).toHaveBeenCalledWith(error);
		});
	});
});
