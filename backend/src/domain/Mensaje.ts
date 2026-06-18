import { v4 as uuidv4 } from 'uuid';
import { ValidationError } from './errors/ValidationError';
import { Usuario } from './Usuario';

export class Mensaje
{
	private id: string;
	private emisor: Usuario;
	private receptor: Usuario;
	private contenido: string;
	private fechaEnvio: Date;
	private leido: boolean;

	constructor(
		emisor: Usuario,
		receptor: Usuario,
		contenido: string,
		id?: string,
		fechaEnvio?: Date,
		leido?: boolean
	)
	{
		if (!contenido.trim()) throw new ValidationError('El mensaje no puede estar vacío');

		this.id = id ?? uuidv4();
		this.emisor = emisor;
		this.receptor = receptor;
		this.contenido = contenido;
		this.fechaEnvio = fechaEnvio ?? new Date();
		this.leido = leido ?? false;
	}

	public getId = (): string => this.id;
	public getEmisor = (): Usuario => this.emisor;
	public getReceptor = (): Usuario => this.receptor;
	public getContenido = (): string => this.contenido;
	public getFechaEnvio = (): Date => this.fechaEnvio;
	public isLeido = (): boolean => this.leido;

	public marcarComoLeido = (): void =>
	{
		this.leido = true;
	};
}
