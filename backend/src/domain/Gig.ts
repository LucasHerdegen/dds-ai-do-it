import { v4 as uuidv4 } from 'uuid';
import { Categoria } from './Categoria';
import { Paquete } from './Paquete';
import { Usuario } from './Usuario';

export class Gig
{
	private id: string;
	private nombre: string;
	private descripcion: string;
	private categoria: Categoria;
	private paquetes: Paquete[];
	private multimedia: string[];
	private vendedor: Usuario;

	constructor(
		nombre: string,
		descripcion: string,
		categoria: Categoria,
		paquetes: Paquete[],
		multimedia: string[],
		vendedor: Usuario,
		id?: string
	)
	{
		this.id = id ?? uuidv4();
		this.nombre = nombre;
		this.descripcion = descripcion;
		this.categoria = categoria;
		this.paquetes = paquetes;
		this.multimedia = multimedia;
		this.vendedor = vendedor;
	}

	public getId = (): string => this.id;
	public getNombre = (): string => this.nombre;
	public getDescripcion = (): string => this.descripcion;
	public getCategoria = (): Categoria => this.categoria;
	public getPaquetes = (): Paquete[] => [...this.paquetes];
	public getMultimedia = (): string[] => [...this.multimedia];
	public getVendedor = (): Usuario => this.vendedor;

	public precioEstaEntre = (inicio: number, fin: number): boolean =>
		this.paquetes.some(paquete => paquete.getPrecio() >= inicio && paquete.getPrecio() <= fin);
}
