import fastifyPlugin from "fastify-plugin";

import { createFlashcardSchema } from "../modules/flashcards/flashcard.schema.js";

async function schemasPlugin(fastify) {
    fastify.addSchema(createFlashcardSchema);
}

export default fastifyPlugin(schemasPlugin);