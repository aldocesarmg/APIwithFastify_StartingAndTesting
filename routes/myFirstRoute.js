import FlashCardRepository from './../src/modules/flashcards/flashcard.repository.js';
import FlashCardService from './../src/modules/flashcards/flashcard.service.js';
import FlashCardController from './../src/modules/flashcards/flashcard.controller.js';

// ROUTES
export default async function allRoutes (fastify, options) {
    const flashcardsRepository = new FlashCardRepository(fastify.prisma);
    const flashcardsService = new FlashCardService(flashcardsRepository);
    const flashcardsController = new FlashCardController(flashcardsService);

    // one route
    fastify.get('/', async (req, res) => {
        return { hello: 'world'}
    });

    /*
    fastify.get('/flashcards', async (req, res) => {
        const client = await fastify.pg.connect();
        
        try {
            const { rows } = await client.query('SELECT * FROM decks');
            return rows;
        } finally {
            await client.release();
        }
    });
    */

    fastify.route({
        method: 'POST',
        url: '/flashcards',
        schema: {
            body: { $ref: 'createFlashcardSchema#' },
            response: {
                201: { $ref: 'createFlashcardSchemaResponse#'}
            }
        },
        handler: flashcardsController.create
    })
}