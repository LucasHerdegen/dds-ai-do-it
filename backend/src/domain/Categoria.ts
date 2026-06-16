export class Categoria
{
	private nombre: string;
	private descripcion: string;

	constructor(nombre: string, descripcion: string)
	{
		this.nombre = nombre;
		this.descripcion = descripcion;
	}

	public getNombre = (): string => this.nombre;
	public getDescripcion = (): string => this.descripcion;
}
