import { Usuario } from '../domain/Usuario';
import type { IUsuariosRepository } from './IUsuariosRepository';

export class InMemoryUsuariosRepository implements IUsuariosRepository
{
	private usuarios: Usuario[] = [];

	public guardar = async (usuario: Usuario): Promise<void> =>
	{
		this.usuarios.push(usuario);
	};

	public buscarPorEmail = async (email: string): Promise<Usuario | null> =>
	{
		const usuario = this.usuarios.find(u => u.getEmail() === email);
		return usuario || null;
	};

	public buscarPorId = async (id: string): Promise<Usuario | null> =>
	{
		const usuario = this.usuarios.find(u => u.getId() === id);
		return usuario || null;
	};
}
