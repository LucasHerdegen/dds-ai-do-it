import { EstadoPedido } from './EstadoPedido';
import { Pedido } from './Pedido';
import { Usuario } from './Usuario';

export class CambioEstadoPedido
{
	private pedido: Pedido;
	private estado: EstadoPedido;
	private quien: Usuario;

	constructor(pedido: Pedido, estado: EstadoPedido, quien: Usuario)
	{
		this.pedido = pedido;
		this.estado = estado;
		this.quien = quien;
	}

	public getPedido = (): Pedido => this.pedido;
	public getEstado = (): EstadoPedido => this.estado;
	public getQuien = (): Usuario => this.quien;
}
