import { ValidationError } from './errors/ValidationError';
import { Usuario } from './Usuario';

export class Mensaje
{
	private usuario: Usuario;
	private mensaje: string;
	private enviado: Date;

	constructor(usuario: Usuario, mensaje: string, enviado: Date = new Date())
	{
		if (!mensaje.trim()) throw new ValidationError('El mensaje no puede estar vacío');

		this.usuario = usuario;
		this.mensaje = mensaje;
		this.enviado = enviado;
	}

	public getUsuario = (): Usuario => this.usuario;
	public getMensaje = (): string => this.mensaje;
	public getEnviado = (): Date => this.enviado;
}
