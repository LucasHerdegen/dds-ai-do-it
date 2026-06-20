import { v4 as uuidv4 } from 'uuid';
import { ValidationError } from './errors/ValidationError';
import { Gig } from './Gig';
import { Usuario } from './Usuario';

export class Opinion
{
	private id: string;
	private cliente: Usuario;
	private gig: Gig;
	private detalle: string;
	private puntuacion: number;
	private fechaCreacion: Date;

	constructor(cliente: Usuario, gig: Gig, detalle: string, puntuacion: number, id?: string, fechaCreacion?: Date)
	{
		if (puntuacion < 1 || puntuacion > 5) throw new ValidationError('La puntuación debe estar entre 1 y 5');

		this.id = id ?? uuidv4();
		this.cliente = cliente;
		this.gig = gig;
		this.detalle = detalle;
		this.puntuacion = puntuacion;
		this.fechaCreacion = fechaCreacion ?? new Date();
	}

	public getId = (): string => this.id;
	public getCliente = (): Usuario => this.cliente;
	public getGig = (): Gig => this.gig;
	public getDetalle = (): string => this.detalle;
	public getPuntuacion = (): number => this.puntuacion;
	public getFechaCreacion = (): Date => this.fechaCreacion;
}
