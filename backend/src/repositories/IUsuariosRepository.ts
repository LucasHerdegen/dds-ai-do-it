import { Usuario } from '../domain/Usuario';

export interface IUsuariosRepository
{
	guardar(usuario: Usuario): Promise<void>;
	buscarPorEmail(email: string): Promise<Usuario | null>;
	buscarPorId(id: string): Promise<Usuario | null>;
}
