export interface CambioEstadoResponseDTO
{
	id: string;
	pedidoId: string;
	estado: string;
	quien: {
		id: string;
		nombre: string;
	};
	fechaCreacion: string;
}
