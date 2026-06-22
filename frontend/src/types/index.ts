export interface PaginatedResponse<T>
{
	data: T[];
	total: number;
	page: number;
	totalPages: number;
}

export interface Usuario
{
	id: string;
	email: string;
	nombre: string;
	apellido: string;
	rol: 'cliente' | 'freelancer';
}

export interface Categoria
{
	id: string;
	nombre: string;
}

export interface Paquete
{
	id: string;
	nombre: string;
	descripcion: string;
	precio: number;
	diasEntrega: number;
}

export interface Gig
{
	id: string;
	nombre: string;
	descripcion: string;
	categoria: {
		id: string;
		nombre: string;
	};
	precioDesde: number;
	multimedia: string[];
	vendedor: {
		id: string;
		nombre: string;
	};
	puntajePromedio: number;
	fechaPublicacion: string;
	paquetes?: Paquete[];
}

export interface Opinion
{
	id: string;
	cliente: {
		id: string;
		nombre: string;
	};
	detalle: string;
	puntuacion: number;
	fechaCreacion: string;
}

export interface Mensaje
{
	id: string;
	emisorId: string;
	receptorId: string;
	contenido: string;
	fechaEnvio: string;
	leido: boolean;
}

export interface Conversacion
{
	otroUsuario: {
		id: string;
		nombre: string;
		apellido: string;
		rol: string;
	};
	ultimoMensaje: {
		contenido: string;
		fechaEnvio: string;
		leido: boolean;
		emisorId: string;
	};
	mensajesNoLeidos: number;
}

export interface Pedido
{
	id: string;
	cliente: {
		id: string;
		nombre: string;
	};
	gig: {
		id: string;
		nombre: string;
	};
	vendedor: {
		id: string;
		nombre: string;
	};
	paquete: {
		id: string;
		nombre: string;
	};
	total: number;
	estado: 'PENDIENTE' | 'CONFIRMADO' | 'EN_REVISION' | 'ENTREGADO' | 'CANCELADO';
	puntuacion: number;
}

export interface HistorialPedido
{
	id: string;
	pedidoId: string;
	estado: 'PENDIENTE' | 'CONFIRMADO' | 'EN_REVISION' | 'ENTREGADO' | 'CANCELADO';
	quien: {
		id: string;
		nombre: string;
	};
	fechaCreacion: string;
}
