export const createFlashcardSchema = {
    $id: 'createFlashcardSchema',
    type: 'object',
    properties: {
        question: { type: 'string' },
        answer: { type: 'string' },
        difficulty: { type: 'string' },
        deckid: { type: 'integer' },
        tags: { type: 'string' },
        ownerid: { type: 'integer' },
        creationdatetime: { type: 'string', format: 'date-time' },
        lastmodificationdatetime: { type: 'string', format: 'date-time' }
    },
    required: ['question', 'answer', 'difficulty', 'deckid', 'ownerid']
}

export const createFlashcardSchemaResponse = {
    $id: 'createFlashcardSchemaResponse',
    type: 'object',
    properties: {
        responseText: { type: 'string' }
    },
    required: ['responseText']
}