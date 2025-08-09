import { getUsers } from "../controllers/userController";

export default async function (fastify: any, opts: any) {
    fastify.get('/',
        {
            preHandler: [], // runs before handler
            handler: getUsers
        }
    );

    fastify.get('/:id', async (req: any) => {
        return { id: req.params.id, name: 'User ' + req.params.id };
    });
}
