import { v4 as uuidv4 } from 'uuid';
import { EstadoPedido } from './EstadoPedido';
import { Pedido } from './Pedido';
import { Usuario } from './Usuario';

export class CambioEstadoPedido
{
	private id: string;
	private pedido: Pedido;
	private estado: EstadoPedido;
	private quien: Usuario;
	private fechaCreacion: Date;

	constructor(pedido: Pedido, estado: EstadoPedido, quien: Usuario, id?: string, fechaCreacion?: Date)
	{
		this.id = id ?? uuidv4();
		this.pedido = pedido;
		this.estado = estado;
		this.quien = quien;
		this.fechaCreacion = fechaCreacion ?? new Date();
	}

	public getId = (): string => this.id;
	public getPedido = (): Pedido => this.pedido;
	public getEstado = (): EstadoPedido => this.estado;
	public getQuien = (): Usuario => this.quien;
	public getFechaCreacion = (): Date => this.fechaCreacion;
}
