import { ValidationError } from './errors/ValidationError';

export class Paquete
{
	private nombre: string;
	private descripcion: string;
	private precio: number;
	private diasEntrega: number;

	constructor(nombre: string, descripcion: string, precio: number, diasEntrega: number)
	{
		if (precio < 0) throw new ValidationError('El precio no puede ser negativo');
		if (diasEntrega <= 0) throw new ValidationError('Los días de entrega deben ser mayores a cero');

		this.nombre = nombre;
		this.descripcion = descripcion;
		this.precio = precio;
		this.diasEntrega = diasEntrega;
	}

	public getNombre = (): string => this.nombre;
	public getDescripcion = (): string => this.descripcion;
	public getPrecio = (): number => this.precio;
	public getDiasEntrega = (): number => this.diasEntrega;
}
