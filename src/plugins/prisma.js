import fastifyPlugin from "fastify-plugin";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function prismaPlugin(fastify) {
    fastify.decorate('prisma', prisma);

    fastify.addHook('onClose', async (fastify) => {
        await fastify.prisma.$disconnect();
    })
}

export default fastifyPlugin(prismaPlugin);