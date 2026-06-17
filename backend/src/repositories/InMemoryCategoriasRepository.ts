import { Categoria } from '../domain/Categoria';
import type { ICategoriasRepository } from './ICategoriasRepository';

export class InMemoryCategoriasRepository implements ICategoriasRepository
{
	private categorias: Categoria[] = [
		new Categoria('Desarrollo Web', 'Creación de sitios y aplicaciones web', 'cat-dev'),
		new Categoria('Diseño Gráfico', 'Diseño de logos, banners y más', 'cat-design'),
		new Categoria('Marketing Digital', 'SEO, SEM y redes sociales', 'cat-marketing')
	];

	public async buscarTodas(): Promise<Categoria[]>
	{
		return this.categorias;
	}

	public async buscarPorId(id: string): Promise<Categoria | null>
	{
		const categoria = this.categorias.find(c => c.getId() === id);
		return categoria || null;
	}
}
