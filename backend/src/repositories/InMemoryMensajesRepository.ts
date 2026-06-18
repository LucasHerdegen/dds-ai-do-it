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

		return filtrados.sort((a, b) => a.getFechaEnvio().getTime() - b.getFechaEnvio().getTime());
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
