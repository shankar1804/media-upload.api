import fastify from 'fastify'

const server = fastify()

server.get('/ping', async (request, reply) => {

    const { test }: any = request.query;
    return `<h1>${test}<h1>`

})

server.listen({ port: 8080 }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})