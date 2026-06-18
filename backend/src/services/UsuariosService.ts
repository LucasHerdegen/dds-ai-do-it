import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { InvalidCredentialsError, UserAlreadyExistsError } from '../domain/errors/AuthErrors';
import { NotFoundError } from '../domain/errors/NotFoundError';
import { Usuario } from '../domain/Usuario';
import type { LoginDTO, RegisterDTO } from '../dtos/AuthDTOs';
import { paginateArray, type PaginatedResponse } from '../dtos/CommonDTOs';
import type { GigResponseDTO } from '../dtos/GigDTOs';
import { GigMapper } from '../mappers/GigMapper';
import type { IGigsRepository } from '../repositories/IGigsRepository';
import type { IOpinionesRepository } from '../repositories/IOpinionesRepository';
import type { IUsuariosRepository } from '../repositories/IUsuariosRepository';
import type { IUsuariosService } from './IUsuariosService';

export class UsuariosService implements IUsuariosService
{
	private readonly jwtSecret: string;

	constructor(
		private readonly usuariosRepository: IUsuariosRepository,
		private readonly gigsRepository: IGigsRepository,
		private readonly opinionesRepository: IOpinionesRepository
	)
	{
		this.jwtSecret = process.env.JWT_SECRET || 'secret-key';
	}

	public registrarUsuario = async (dto: RegisterDTO): Promise<{ token: string; usuario: any; }> =>
	{
		const usuarioExistente = await this.usuariosRepository.buscarPorEmail(dto.email);
		if (usuarioExistente) throw new UserAlreadyExistsError(dto.email);

		const salt = await bcrypt.genSalt(10);
		const passwordHash = await bcrypt.hash(dto.password, salt);

		const nuevoUsuario = new Usuario(dto.nombre, dto.apellido, dto.email, passwordHash, dto.rol);
		await this.usuariosRepository.guardar(nuevoUsuario);

		const token = this.generarToken(nuevoUsuario);
		return {
			token,
			usuario: {
				id: nuevoUsuario.getId(),
				email: nuevoUsuario.getEmail(),
				nombre: nuevoUsuario.getNombre(),
				apellido: nuevoUsuario.getApellido(),
				rol: nuevoUsuario.getRol()
			}
		};
	};

	public loginUsuario = async (dto: LoginDTO): Promise<{ token: string; usuario: any; }> =>
	{
		const usuario = await this.usuariosRepository.buscarPorEmail(dto.email);
		if (!usuario) throw new InvalidCredentialsError();

		const isMatch = await bcrypt.compare(dto.password, usuario.getPasswordHash());
		if (!isMatch) throw new InvalidCredentialsError();

		const token = this.generarToken(usuario);
		return {
			token,
			usuario: {
				id: usuario.getId(),
				email: usuario.getEmail(),
				nombre: usuario.getNombre(),
				apellido: usuario.getApellido(),
				rol: usuario.getRol()
			}
		};
	};

	public agregarFavorito = async (usuarioId: string, gigId: string): Promise<void> =>
	{
		const usuario = await this.usuariosRepository.buscarPorId(usuarioId);
		if (!usuario) throw new NotFoundError('Usuario');

		const gig = await this.gigsRepository.buscarPorId(gigId);
		if (!gig) throw new NotFoundError('Gig');

		usuario.agregarFavorito(gig);
		await this.usuariosRepository.guardar(usuario);
	};

	public removerFavorito = async (usuarioId: string, gigId: string): Promise<void> =>
	{
		const usuario = await this.usuariosRepository.buscarPorId(usuarioId);
		if (!usuario) throw new NotFoundError('Usuario');

		const gig = await this.gigsRepository.buscarPorId(gigId);
		if (!gig) throw new NotFoundError('Gig');

		usuario.removerFavorito(gig);
		await this.usuariosRepository.guardar(usuario);
	};

	public obtenerFavoritos = async (
		usuarioId: string,
		page: number = 1,
		limit: number = 10
	): Promise<PaginatedResponse<GigResponseDTO>> =>
	{
		const usuario = await this.usuariosRepository.buscarPorId(usuarioId);
		if (!usuario) throw new NotFoundError('Usuario');

		const favoritos = usuario.getFavoritos();

		const response = await Promise.all(favoritos.map(async gig =>
		{
			const opiniones = await this.opinionesRepository.buscarPorGig(gig.getId());
			const puntajePromedio = opiniones.length > 0
				? opiniones.reduce((acc, op) => acc + op.getPuntuacion(), 0) / opiniones.length
				: 0;
			return GigMapper.toDTO(gig, puntajePromedio);
		}));

		return paginateArray(response, page, limit);
	};

	private generarToken(usuario: Usuario): string
	{
		return jwt.sign(
			{
				id: usuario.getId(),
				email: usuario.getEmail(),
				nombre: usuario.getNombre(),
				apellido: usuario.getApellido(),
				rol: usuario.getRol()
			},
			this.jwtSecret,
			{ expiresIn: '24h' }
		);
	}
}
