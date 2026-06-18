/// <reference types="jest" />
import express from 'express';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { v4 as uuidv4 } from 'uuid';
import { errorHandler } from '../../middlewares/ErrorHandler';
import { pedidosRoutes } from '../../routes/PedidosRoutes';

const app = express();
app.use(express.json());
app.use('/pedidos', pedidosRoutes);
app.use(errorHandler);

const JWT_SECRET = process.env.JWT_SECRET || 'secret-key';

describe('PedidosController Integration Tests', () =>
{
	let tokenCliente: string;
	let tokenFreelancer: string;
	let clienteId: string;
	let freelancerId: string;

	beforeAll(() =>
	{
		clienteId = uuidv4();
		freelancerId = uuidv4();
		tokenCliente = jwt.sign({ id: clienteId, role: 'cliente' }, JWT_SECRET);
		tokenFreelancer = jwt.sign({ id: freelancerId, role: 'freelancer' }, JWT_SECRET);
	});

	it('POST /pedidos debería retornar 400 por validación de Zod si faltan campos', async () =>
	{
		const response = await request(app)
			.post('/pedidos')
			.set('Authorization', `Bearer ${tokenCliente}`)
			.send({});

		expect(response.status).toBe(400);
		expect(response.body.error).toBe('Error de validación de datos');
	});

	it('POST /pedidos debería retornar 404 si el gig o cliente no existe (mock repo null)', async () =>
	{
		const response = await request(app)
			.post('/pedidos')
			.set('Authorization', `Bearer ${tokenCliente}`)
			.send({ gigId: uuidv4(), paqueteId: uuidv4() });

		expect(response.status).toBe(404);
		expect(response.body.error).toBe('Cliente no encontrado');
	});

	it('GET /pedidos debería retornar 200 y una lista vacía para cliente', async () =>
	{
		const response = await request(app)
			.get('/pedidos')
			.set('Authorization', `Bearer ${tokenCliente}`);

		expect(response.status).toBe(200);
		expect(response.body.data).toEqual([]);
	});

	it('GET /pedidos debería retornar 401 si no hay token JWT', async () =>
	{
		const response = await request(app).get('/pedidos');

		expect(response.status).toBe(401);
		expect(response.body.error).toBe('Token de autenticación no proporcionado o inválido');
	});

	it('PATCH /pedidos/:id/estado debería retornar 400 si el estado es inválido', async () =>
	{
		const response = await request(app)
			.patch(`/pedidos/${uuidv4()}/estado`)
			.set('Authorization', `Bearer ${tokenFreelancer}`)
			.send({ estado: 'ESTADO_INVENTADO' });

		expect(response.status).toBe(400);
		expect(response.body.error).toBe('Error de validación de datos');
	});
});
