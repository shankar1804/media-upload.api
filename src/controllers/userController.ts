import { FastifyReply, FastifyRequest } from "fastify";

export async function getUsers(req: FastifyRequest, reply: FastifyReply) {
    return [{ id: 1, name: 'Uma' }, { id: 2, name: 'Shankar' }];
}