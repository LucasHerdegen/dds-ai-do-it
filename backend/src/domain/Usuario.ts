import { v4 as uuidv4 } from 'uuid';
import { Gig } from './Gig';

export class Usuario
{
	private id: string;
	private nombre: string;
	private apellido: string;
	private email: string;
	private passwordHash: string;
	private favoritos: Gig[];

	constructor(nombre: string, apellido: string, email: string, passwordHash: string, id?: string)
	{
		this.id = id ?? uuidv4();
		this.nombre = nombre;
		this.apellido = apellido;
		this.email = email;
		this.passwordHash = passwordHash;
		this.favoritos = [];
	}

	public getId = (): string => this.id;

	public getNombre = (): string => this.nombre;
	public getApellido = (): string => this.apellido;
	public getEmail = (): string => this.email;
	public getPasswordHash = (): string => this.passwordHash;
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
