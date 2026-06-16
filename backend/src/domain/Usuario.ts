import { Gig } from './Gig';

export class Usuario
{
	private nombre: string;
	private apellido: string;
	private favoritos: Gig[];

	constructor(nombre: string, apellido: string)
	{
		this.nombre = nombre;
		this.apellido = apellido;
		this.favoritos = [];
	}

	public getNombre = (): string => this.nombre;
	public getApellido = (): string => this.apellido;
	public getFavoritos = (): Gig[] => [...this.favoritos];

	public agregarFavorito(gig: Gig): void
	{
		if (!this.favoritos.includes(gig)) this.favoritos.push(gig);
	}

	public removerFavorito = (gig: Gig): void =>
	{
		this.favoritos = this.favoritos.filter(f => f !== gig);
	};
}
