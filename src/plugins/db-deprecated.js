import fastifyPlugin from "fastify-plugin";
import fastifyPostgres from "@fastify/postgres";

async function postgresConnector(fastify, options) {
    fastify.register(fastifyPostgres, {
        connectionString: 'postgresql://postgres:aldocesar0206@localhost:5432/FlashcardsProject' //postgres://postgres@localhost/postgres
    });
}

export default fastifyPlugin(postgresConnector);