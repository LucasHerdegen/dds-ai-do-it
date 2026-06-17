import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { InvalidCredentialsError, UserAlreadyExistsError } from '../domain/errors/AuthErrors';
import { Usuario } from '../domain/Usuario';
import type { LoginDTO, RegisterDTO } from '../dtos/AuthDTOs';
import type { IUsuariosRepository } from '../repositories/IUsuariosRepository';
import type { IUsuariosService } from './IUsuariosService';

export class UsuariosService implements IUsuariosService
{
	private readonly jwtSecret: string;

	constructor(private readonly usuariosRepository: IUsuariosRepository)
	{
		this.jwtSecret = process.env.JWT_SECRET || 'secret-key';
	}

	public registrarUsuario = async (dto: RegisterDTO): Promise<{ token: string; }> =>
	{
		const usuarioExistente = await this.usuariosRepository.buscarPorEmail(dto.email);
		if (usuarioExistente) throw new UserAlreadyExistsError(dto.email);

		const salt = await bcrypt.genSalt(10);
		const passwordHash = await bcrypt.hash(dto.password, salt);

		const nuevoUsuario = new Usuario(dto.nombre, dto.apellido, dto.email, passwordHash);
		await this.usuariosRepository.guardar(nuevoUsuario);

		const token = this.generarToken(nuevoUsuario);
		return { token };
	};

	public loginUsuario = async (dto: LoginDTO): Promise<{ token: string; }> =>
	{
		const usuario = await this.usuariosRepository.buscarPorEmail(dto.email);
		if (!usuario) throw new InvalidCredentialsError();

		const isMatch = await bcrypt.compare(dto.password, usuario.getPasswordHash());
		if (!isMatch) throw new InvalidCredentialsError();

		const token = this.generarToken(usuario);
		return { token };
	};

	private generarToken(usuario: Usuario): string
	{
		return jwt.sign(
			{
				id: usuario.getId(),
				email: usuario.getEmail(),
				nombre: usuario.getNombre(),
				apellido: usuario.getApellido()
			},
			this.jwtSecret,
			{ expiresIn: '24h' }
		);
	}
}
