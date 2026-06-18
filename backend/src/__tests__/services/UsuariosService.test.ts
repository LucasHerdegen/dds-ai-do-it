import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { InvalidCredentialsError, UserAlreadyExistsError } from '../../../src/domain/errors/AuthErrors';
import { Gig } from '../../../src/domain/Gig';
import { Usuario } from '../../../src/domain/Usuario';
import { InMemoryUsuariosRepository } from '../../../src/repositories/InMemoryUsuariosRepository';
import { UsuariosService } from '../../../src/services/UsuariosService';

describe('UsuariosService', () =>
{
	let usuariosRepository: InMemoryUsuariosRepository;
	let gigsRepository: any;
	let opinionesRepository: any;
	let usuariosService: UsuariosService;

	beforeEach(() =>
	{
		usuariosRepository = new InMemoryUsuariosRepository();
		gigsRepository = { buscarPorId: jest.fn() };
		opinionesRepository = { buscarPorGig: jest.fn() };
		usuariosService = new UsuariosService(usuariosRepository, gigsRepository, opinionesRepository);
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

	describe('favoritos', () =>
	{
		it('deberia agregar un favorito exitosamente', async () =>
		{
			const usuario = new Usuario('Test', 'User', 'test@test.com', 'hashedPassword');
			await usuariosRepository.guardar(usuario);

			const freelancer = new Usuario('Free', 'Lancer', 'free@test.com', 'hashed');
			const categoria = { getId: () => 'cat1', getNombre: () => 'Cat 1' } as any;
			const gig = { getId: () => 'gig1', getVendedor: () => freelancer, getCategoria: () => categoria } as unknown as Gig;
			gigsRepository.buscarPorId = jest.fn<any>().mockResolvedValue(gig) as any;

			await usuariosService.agregarFavorito(usuario.getId(), 'gig1');

			const guardado = await usuariosRepository.buscarPorId(usuario.getId());
			expect(guardado!.getFavoritos()).toContain(gig);
		});

		it('deberia remover un favorito exitosamente', async () =>
		{
			const usuario = new Usuario('Test', 'User', 'test@test.com', 'hashedPassword');
			const freelancer = new Usuario('Free', 'Lancer', 'free@test.com', 'hashed');
			const categoria = { getId: () => 'cat1', getNombre: () => 'Cat 1' } as any;
			const gig = { getId: () => 'gig1', getVendedor: () => freelancer, getCategoria: () => categoria } as unknown as Gig;

			usuario.agregarFavorito(gig);
			await usuariosRepository.guardar(usuario);

			gigsRepository.buscarPorId = jest.fn<any>().mockResolvedValue(gig) as any;

			await usuariosService.removerFavorito(usuario.getId(), 'gig1');

			const guardado = await usuariosRepository.buscarPorId(usuario.getId());
			expect(guardado!.getFavoritos()).not.toContain(gig);
		});
	});
});
