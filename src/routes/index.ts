import { FastifyInstance, FastifyPluginOptions } from 'fastify';
import userRoutes from './users';

export default async function (fastify: FastifyInstance, opts: FastifyPluginOptions) {
    fastify.register(userRoutes, { prefix: '/users' });
}
