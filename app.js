import fastify from "fastify";
import { createFlashcardSchema, createFlashcardSchemaResponse } from "./src/modules/flashcards/flashcard.schema.js";
import allRoutes from "./routes/myFirstRoute.js";
import prismaPlugin from "./src/plugins/prisma.js";

const app = fastify({
    logger: true
});

await app.register(prismaPlugin);
app.addSchema(createFlashcardSchema);
app.addSchema(createFlashcardSchemaResponse);
app.register(allRoutes);

export default app;