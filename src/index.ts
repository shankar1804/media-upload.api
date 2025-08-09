import fastify from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import routes from './routes';

const app = fastify({ logger: true });

async function startServer() {
    await app.register(swagger, {

        openapi: {
            info: {
                title: 'My Fastify API',
                description: 'API documentation for my Fastify application',
                version: '1.0.0',
            },
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT'
                    },
                    apikey: {
                        type: 'apiKey',
                        in: 'header',
                        name: 'apikey',
                    }
                }
            },
            security: [
                {
                    bearerAuth: [],
                    apikey: []
                }
            ]
        },
    });

    await app.register(swaggerUi, {
        routePrefix: '/documentation',
        uiConfig: {
            docExpansion: 'none',
            deepLinking: true,
        },
    });


    app.register(routes, { prefix: '/v1/api' });
    // app.get('/example/:userId', function (request, reply) {
    //     const { userId }: any = request.params;
    //     reply.code(200).send({ message: `Hello, ${userId}!` });
    //     // return { message: 'Hello from Fastify!' };

    // })

    try {
        await app.listen({ port: 3000 });
        app.log.info(`Server listening on http://localhost:3000`);
        app.log.info(`Swagger UI available at http://localhost:3000/documentation`);
        process.exit(1);

    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

startServer();