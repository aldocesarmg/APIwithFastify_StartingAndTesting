class FlashCardController {
    constructor(service) {
        this.service = service;
    }

    create = async (req, rep) => {
        const flashcard = await this.service.createFlashcard(req.body);

        return reply.code(201).send({'responseText': 'Successfully added'});
    }
}

export default FlashCardController;