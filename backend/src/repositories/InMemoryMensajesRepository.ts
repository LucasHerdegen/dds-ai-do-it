import { Mensaje } from '../domain/Mensaje';
import type { IMensajesRepository } from './IMensajesRepository';

export class InMemoryMensajesRepository implements IMensajesRepository
{
	private mensajes: Map<string, Mensaje> = new Map();

	public guardar = async (mensaje: Mensaje): Promise<void> =>
	{
		this.mensajes.set(mensaje.getId(), mensaje);
	};

	public buscarEntreUsuarios = async (usuario1Id: string, usuario2Id: string): Promise<Mensaje[]> =>
	{
		const filtrados = Array.from(this.mensajes.values()).filter(m =>
		{
			const emisor = m.getEmisor().getId();
			const receptor = m.getReceptor().getId();
			return (emisor === usuario1Id && receptor === usuario2Id)
				|| (emisor === usuario2Id && receptor === usuario1Id);
		});

		return filtrados.sort((a, b) => b.getFechaEnvio().getTime() - a.getFechaEnvio().getTime());
	};

	public obtenerConversaciones = async (
		usuarioId: string
	): Promise<{ otroUsuarioId: string; ultimoMensaje: Mensaje; noLeidos: number; }[]> =>
	{
		const conversacionesMap = new Map<string, { ultimoMensaje: Mensaje; noLeidos: number; }>();

		for (const msj of this.mensajes.values())
		{
			const emisorId = msj.getEmisor().getId();
			const receptorId = msj.getReceptor().getId();

			if (emisorId === usuarioId || receptorId === usuarioId)
			{
				const otroUsuarioId = emisorId === usuarioId ? receptorId : emisorId;
				const isNoLeido = receptorId === usuarioId && !msj.isLeido();

				const curr = conversacionesMap.get(otroUsuarioId);

				if (!curr)
				{
					conversacionesMap.set(otroUsuarioId, {
						ultimoMensaje: msj,
						noLeidos: isNoLeido ? 1 : 0
					});
				} else
				{
					let noLeidos = curr.noLeidos;
					if (isNoLeido) noLeidos++;

					let ultimoMensaje = curr.ultimoMensaje;
					if (msj.getFechaEnvio() > ultimoMensaje.getFechaEnvio())
						ultimoMensaje = msj;

					conversacionesMap.set(otroUsuarioId, { ultimoMensaje, noLeidos });
				}
			}
		}

		return Array.from(conversacionesMap.entries()).map(([otroUsuarioId, data]) => ({
			otroUsuarioId,
			...data
		})).sort((a, b) => b.ultimoMensaje.getFechaEnvio().getTime() - a.ultimoMensaje.getFechaEnvio().getTime());
	};

	public marcarComoLeidos = async (emisorId: string, receptorId: string): Promise<void> =>
	{
		for (const mensaje of this.mensajes.values())
		{
			if (
				mensaje.getEmisor().getId() === emisorId && mensaje.getReceptor().getId() === receptorId
				&& !mensaje.isLeido()
			)
				mensaje.marcarComoLeido();
		}
	};
}
