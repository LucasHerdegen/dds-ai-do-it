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
	tiempoEntregaDias: number;
}

export interface Gig
{
	id: string;
	vendedorId: string;
	titulo: string;
	descripcion: string;
	categoria: Categoria;
	paquetes: Paquete[];
	imagenes: string[];
}

export interface Opinion
{
	id: string;
	gigId: string;
	compradorId: string;
	calificacion: number;
	comentario: string;
	fecha: string;
}

export interface Pedido
{
	id: string;
	gigId: string;
	paqueteId: string;
	compradorId: string;
	vendedorId: string;
	estado: 'PENDIENTE' | 'EN_PROGRESO' | 'ENTREGADO' | 'CANCELADO';
	fechaCreacion: string;
}
