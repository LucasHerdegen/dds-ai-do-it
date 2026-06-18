import type { LoginDTO, RegisterDTO } from '../dtos/AuthDTOs';
import type { PaginatedResponse } from '../dtos/CommonDTOs';
import type { GigResponseDTO } from '../dtos/GigDTOs';

export interface IUsuariosService
{
	registrarUsuario(dto: RegisterDTO): Promise<{ token: string; usuario: any; }>;
	loginUsuario(dto: LoginDTO): Promise<{ token: string; usuario: any; }>;
	agregarFavorito(usuarioId: string, gigId: string): Promise<void>;
	removerFavorito(usuarioId: string, gigId: string): Promise<void>;
	obtenerFavoritos(usuarioId: string, page?: number, limit?: number): Promise<PaginatedResponse<GigResponseDTO>>;
}
