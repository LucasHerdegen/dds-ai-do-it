import { v4 as uuidv4 } from 'uuid';
import { ValidationError } from './errors/ValidationError';
import { EstadoPedido } from './EstadoPedido';
import { Gig } from './Gig';
import { Mensaje } from './Mensaje';
import { Paquete } from './Paquete';
import { Usuario } from './Usuario';

export class Pedido
{
	private id: string;
	private cliente: Usuario;
	private gig: Gig;
	private paquete: Paquete;
	private total: number;
	private estado: EstadoPedido;
	private puntuacion: number;
	private mensajes: Mensaje[];

	constructor(cliente: Usuario, gig: Gig, paquete: Paquete, id?: string)
	{
		this.id = id ?? uuidv4();
		this.cliente = cliente;
		this.gig = gig;
		this.paquete = paquete;
		this.total = paquete.getPrecio();
		this.estado = EstadoPedido.PENDIENTE;
		this.puntuacion = 0;
		this.mensajes = [];
	}

	public getId = (): string => this.id;
	public getCliente = (): Usuario => this.cliente;
	public getGig = (): Gig => this.gig;
	public getPaquete = (): Paquete => this.paquete;
	public getTotal = (): number => this.total;
	public getEstado = (): EstadoPedido => this.estado;
	public getPuntuacion = (): number => this.puntuacion;
	public getMensajes = (): Mensaje[] => [...this.mensajes];

	public agregarMensaje = (mensaje: Mensaje): void =>
	{
		this.mensajes.push(mensaje);
	};

	public calificar(puntuacion: number): void
	{
		if (this.estado !== EstadoPedido.ENTREGADO) throw new ValidationError('Solo se pueden calificar pedidos entregados');
		if (puntuacion < 1 || puntuacion > 5) throw new ValidationError('La puntuación debe estar entre 1 y 5');

		this.puntuacion = puntuacion;
	}

	public actualizarEstado(nuevoEstado: EstadoPedido): void
	{
		if (nuevoEstado === EstadoPedido.CANCELADO && this.estado === EstadoPedido.ENTREGADO)
			throw new ValidationError('No se puede cancelar un pedido que ya fue entregado');

		this.estado = nuevoEstado;
	}
}
