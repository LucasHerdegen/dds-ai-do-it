import { Mensaje } from '../domain/Mensaje';

export interface IMensajesRepository
{
	guardar(mensaje: Mensaje): Promise<void>;
	buscarEntreUsuarios(usuario1Id: string, usuario2Id: string): Promise<Mensaje[]>;
	obtenerConversaciones(usuarioId: string): Promise<{ otroUsuarioId: string; ultimoMensaje: Mensaje; noLeidos: number }[]>;
	marcarComoLeidos(emisorId: string, receptorId: string): Promise<void>;
}
