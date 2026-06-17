import type { LoginDTO, RegisterDTO } from '../dtos/AuthDTOs';

export interface IUsuariosService
{
	registrarUsuario(dto: RegisterDTO): Promise<{ token: string; }>;
	loginUsuario(dto: LoginDTO): Promise<{ token: string; }>;
}
