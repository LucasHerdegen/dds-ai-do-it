import { InMemoryCambiosEstadoRepository } from '../repositories/InMemoryCambiosEstadoRepository';
import { InMemoryCategoriasRepository } from '../repositories/InMemoryCategoriasRepository';
import { InMemoryGigsRepository } from '../repositories/InMemoryGigsRepository';
import { InMemoryOpinionesRepository } from '../repositories/InMemoryOpinionesRepository';
import { InMemoryPedidosRepository } from '../repositories/InMemoryPedidosRepository';
import { InMemoryUsuariosRepository } from '../repositories/InMemoryUsuariosRepository';
import { InMemoryMensajesRepository } from '../repositories/InMemoryMensajesRepository';
import { Usuario } from '../domain/Usuario';
import { Gig } from '../domain/Gig';
import { Paquete } from '../domain/Paquete';

export const usuariosRepository = new InMemoryUsuariosRepository();
export const gigsRepository = new InMemoryGigsRepository();
export const categoriasRepository = new InMemoryCategoriasRepository();
export const opinionesRepository = new InMemoryOpinionesRepository();
export const pedidosRepository = new InMemoryPedidosRepository();
export const cambiosEstadoRepository = new InMemoryCambiosEstadoRepository();
export const mensajesRepository = new InMemoryMensajesRepository();

import bcrypt from 'bcryptjs';

// SEED DATA FOR TESTING PAGINATION
const seedData = async () => {
    try {
        const categorias = await categoriasRepository.buscarTodas();
        const catDev = categorias[0];

        if (!catDev) {
            console.warn('⚠️ No categories found, skipping gig seed data.');
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash('password123', salt);

        const freelancer = new Usuario(
            'Lucas', 
            'Freelancer', 
            'freelancer@test.com', 
            hash, 
            'freelancer'
        );
        await usuariosRepository.guardar(freelancer);

        const cliente = new Usuario(
            'Juan', 
            'Cliente', 
            'cliente@test.com', 
            hash, 
            'cliente'
        );
        await usuariosRepository.guardar(cliente);

        for (let i = 1; i <= 30; i++) {
            const categoriaActual = categorias[i % categorias.length] || catDev;
            const paquete = new Paquete(`Paquete ${i}`, `Descripción del paquete ${i}`, i * 10, i);
            const gig = new Gig(
                `Servicio de Prueba ${i}`,
                `Descripción detallada para el servicio de prueba número ${i}. Este gig fue generado automáticamente para probar la paginación.`,
                categoriaActual,
                [paquete],
                ['https://picsum.photos/400/300?random=' + i],
                freelancer
            );
            
            // Set date to (i) days ago so that ordering by date can be tested
            const date = new Date();
            date.setDate(date.getDate() - i);
            gig.fechaPublicacion = date;
            
            await gigsRepository.guardar(gig);
        }
        console.log('✅ Seed data inserted: freelancer@test.com and cliente@test.com / password123 with 30 Gigs.');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

seedData();

