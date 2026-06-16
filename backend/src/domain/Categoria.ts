import { v4 as uuidv4 } from 'uuid';

export class Categoria
{
	private id: string;
	private nombre: string;
	private descripcion: string;

	constructor(nombre: string, descripcion: string, id?: string)
	{
		this.id = id ?? uuidv4();
		this.nombre = nombre;
		this.descripcion = descripcion;
	}

	public getId = (): string => this.id;

	public getNombre = (): string => this.nombre;
	public getDescripcion = (): string => this.descripcion;
}
