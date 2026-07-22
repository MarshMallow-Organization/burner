import fastify from 'fastify';

const app = fastify({ logger: true })

app.get('/', async (request, reply) => {
  reply.code(200).send({'message': 'hello world!'});
})

app.listen({ port: 8000, host: "0.0.0.0" }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
}
)
//practicedddddddddd
