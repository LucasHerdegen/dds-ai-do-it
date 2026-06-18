import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { NotFoundError } from '../../../src/domain/errors/NotFoundError';
import { Mensaje } from '../../../src/domain/Mensaje';
import { Usuario } from '../../../src/domain/Usuario';
import type { IMensajesRepository } from '../../../src/repositories/IMensajesRepository';
import type { IUsuariosRepository } from '../../../src/repositories/IUsuariosRepository';
import { MensajesService } from '../../../src/services/MensajesService';

describe('MensajesService', () =>
{
	let mensajesRepository: jest.Mocked<IMensajesRepository>;
	let usuariosRepository: jest.Mocked<IUsuariosRepository>;
	let mensajesService: MensajesService;

	beforeEach(() =>
	{
		mensajesRepository = {
			guardar: jest.fn(),
			buscarEntreUsuarios: jest.fn(),
			marcarComoLeidos: jest.fn()
		};

		usuariosRepository = {
			guardar: jest.fn(),
			buscarPorEmail: jest.fn(),
			buscarPorId: jest.fn()
		};

		mensajesService = new MensajesService(mensajesRepository, usuariosRepository);
	});

	describe('obtenerHistorial', () =>
	{
		it('deberia devolver el historial paginado', async () =>
		{
			const emisor = new Usuario('Test', 'User', 't@t.com', '123', 'cliente', 'emisorId');
			const receptor = new Usuario('Test2', 'User2', 't2@t.com', '123', 'cliente', 'receptorId');
			const mensaje = new Mensaje(emisor, receptor, 'Hola', 'm1');

			mensajesRepository.buscarEntreUsuarios.mockResolvedValue([mensaje]);

			const result = await mensajesService.obtenerHistorial('emisorId', 'receptorId', 1, 10);

			expect(mensajesRepository.buscarEntreUsuarios).toHaveBeenCalledWith('emisorId', 'receptorId');
			expect(result.data).toHaveLength(1);
			expect(result.data[0].contenido).toBe('Hola');
			expect(result.total).toBe(1);
		});
	});

	describe('enviarMensaje', () =>
	{
		it('deberia lanzar error si no existe el emisor', async () =>
		{
			usuariosRepository.buscarPorId.mockResolvedValueOnce(null);

			await expect(mensajesService.enviarMensaje('emisorId', 'receptorId', 'Hola'))
				.rejects.toThrow(NotFoundError);
		});

		it('deberia lanzar error si no existe el receptor', async () =>
		{
			const emisor = new Usuario('Test', 'User', 't@t.com', '123', 'cliente', 'emisorId');
			usuariosRepository.buscarPorId.mockResolvedValueOnce(emisor);
			usuariosRepository.buscarPorId.mockResolvedValueOnce(null);

			await expect(mensajesService.enviarMensaje('emisorId', 'receptorId', 'Hola'))
				.rejects.toThrow(NotFoundError);
		});

		it('deberia guardar y devolver el mensaje enviado', async () =>
		{
			const emisor = new Usuario('Test', 'User', 't@t.com', '123', 'cliente', 'emisorId');
			const receptor = new Usuario('Test2', 'User2', 't2@t.com', '123', 'freelancer', 'receptorId');

			usuariosRepository.buscarPorId.mockResolvedValueOnce(emisor);
			usuariosRepository.buscarPorId.mockResolvedValueOnce(receptor);
			mensajesRepository.guardar.mockResolvedValue();

			const result = await mensajesService.enviarMensaje('emisorId', 'receptorId', 'Hola');

			expect(mensajesRepository.guardar).toHaveBeenCalled();
			expect(result.contenido).toBe('Hola');
			expect(result.emisorId).toBe('emisorId');
			expect(result.receptorId).toBe('receptorId');
			expect(result.leido).toBe(false);
		});
	});
});
