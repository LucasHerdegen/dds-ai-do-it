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
	private fechaPublicacion: Date;

	constructor(
		nombre: string,
		descripcion: string,
		categoria: Categoria,
		paquetes: Paquete[],
		multimedia: string[],
		vendedor: Usuario,
		fechaPublicacion?: Date,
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
		this.fechaPublicacion = fechaPublicacion ?? new Date();
	}

	public getId = (): string => this.id;
	public getNombre = (): string => this.nombre;
	public getDescripcion = (): string => this.descripcion;
	public getCategoria = (): Categoria => this.categoria;
	public getPaquetes = (): Paquete[] => [...this.paquetes];
	public getMultimedia = (): string[] => [...this.multimedia];
	public getVendedor = (): Usuario => this.vendedor;
	public getFechaPublicacion = (): Date => this.fechaPublicacion;

	public getPrecioMinimo = (): number =>
	{
		if (this.paquetes.length === 0) return 0;
		return Math.min(...this.paquetes.map(p => p.getPrecio()));
	};

	public precioEstaEntre = (inicio: number, fin: number): boolean =>
		this.paquetes.some(paquete => paquete.getPrecio() >= inicio && paquete.getPrecio() <= fin);

	public actualizarDetalles(datos: {
		nombre?: string;
		descripcion?: string;
		categoria?: Categoria;
		paquetes?: Paquete[];
		multimedia?: string[];
	}): void
	{
		if (datos.nombre) this.nombre = datos.nombre;
		if (datos.descripcion) this.descripcion = datos.descripcion;
		if (datos.categoria) this.categoria = datos.categoria;
		if (datos.paquetes) this.paquetes = datos.paquetes;
		if (datos.multimedia) this.multimedia = datos.multimedia;
	}
}
