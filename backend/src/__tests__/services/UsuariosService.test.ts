import { jest, describe, it, expect, beforeEach } from '@jest/globals';
import { UserAlreadyExistsError, InvalidCredentialsError } from '../../../src/domain/errors/AuthErrors';
import { Usuario } from '../../../src/domain/Usuario';
import { InMemoryUsuariosRepository } from '../../../src/repositories/InMemoryUsuariosRepository';
import { UsuariosService } from '../../../src/services/UsuariosService';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

describe('UsuariosService', () =>
{
	let usuariosRepository: InMemoryUsuariosRepository;
	let usuariosService: UsuariosService;

	beforeEach(() =>
	{
		usuariosRepository = new InMemoryUsuariosRepository();
		usuariosService = new UsuariosService(usuariosRepository);
		jest.restoreAllMocks();
	});

	describe('registrarUsuario', () =>
	{
		it('deberia registrar un usuario exitosamente', async () =>
		{
			// Arrange
			const dto = {
				nombre: 'Test',
				apellido: 'User',
				email: 'test@test.com',
				password: 'password123'
			};
			jest.spyOn(bcrypt, 'genSalt').mockImplementation(async () => 'salt');
			jest.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hashedPassword');
			jest.spyOn(jwt, 'sign').mockImplementation(() => 'fakeToken');

			// Act
			const result = await usuariosService.registrarUsuario(dto);

			// Assert
			expect(result.token).toBe('fakeToken');
			const guardado = await usuariosRepository.buscarPorEmail('test@test.com');
			expect(guardado).toBeDefined();
			expect(guardado?.getEmail()).toBe('test@test.com');
			expect(guardado?.getPasswordHash()).toBe('hashedPassword');
		});

		it('deberia lanzar error si el email ya existe', async () =>
		{
			// Arrange
			const usuarioExistente = new Usuario('Old', 'User', 'test@test.com', 'hashed');
			await usuariosRepository.guardar(usuarioExistente);

			const dto = {
				nombre: 'Test',
				apellido: 'User',
				email: 'test@test.com',
				password: 'password123'
			};

			// Act & Assert
			await expect(usuariosService.registrarUsuario(dto)).rejects.toThrow(UserAlreadyExistsError);
		});
	});

	describe('loginUsuario', () =>
	{
		it('deberia loguear exitosamente y devolver token', async () =>
		{
			// Arrange
			const usuario = new Usuario('Test', 'User', 'test@test.com', 'hashedPassword');
			await usuariosRepository.guardar(usuario);

			const dto = {
				email: 'test@test.com',
				password: 'password123'
			};

			const compareSpy = jest.spyOn(bcrypt, 'compare').mockImplementation(async () => true);
			jest.spyOn(jwt, 'sign').mockImplementation(() => 'fakeToken');

			// Act
			const result = await usuariosService.loginUsuario(dto);

			// Assert
			expect(result.token).toBe('fakeToken');
			expect(compareSpy).toHaveBeenCalled();
		});

		it('deberia lanzar error si el usuario no existe', async () =>
		{
			// Arrange
			const dto = {
				email: 'nonexistent@test.com',
				password: 'password123'
			};

			// Act & Assert
			await expect(usuariosService.loginUsuario(dto)).rejects.toThrow(InvalidCredentialsError);
		});

		it('deberia lanzar error si la contraseña es incorrecta', async () =>
		{
			// Arrange
			const usuario = new Usuario('Test', 'User', 'test@test.com', 'hashedPassword');
			await usuariosRepository.guardar(usuario);

			const dto = {
				email: 'test@test.com',
				password: 'wrongPassword'
			};

			jest.spyOn(bcrypt, 'compare').mockImplementation(async () => false);

			// Act & Assert
			await expect(usuariosService.loginUsuario(dto)).rejects.toThrow(InvalidCredentialsError);
		});
	});
});
