import { v4 as uuidv4 } from 'uuid';
import { ValidationError } from './errors/ValidationError';

export class Paquete
{
	private id: string;
	private nombre: string;
	private descripcion: string;
	private precio: number;
	private diasEntrega: number;

	constructor(nombre: string, descripcion: string, precio: number, diasEntrega: number, id?: string)
	{
		if (precio < 0) throw new ValidationError('El precio no puede ser negativo');
		if (diasEntrega <= 0) throw new ValidationError('Los días de entrega deben ser mayores a cero');

		this.id = id ?? uuidv4();

		this.nombre = nombre;
		this.descripcion = descripcion;
		this.precio = precio;
		this.diasEntrega = diasEntrega;
	}

	public getId = (): string => this.id;
	public getNombre = (): string => this.nombre;
	public getDescripcion = (): string => this.descripcion;
	public getPrecio = (): number => this.precio;
	public getDiasEntrega = (): number => this.diasEntrega;
}
