class FlashCardRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async createFlashcard(data) {
        return this.prisma.flashcards.create({
            data
        });
    }
}

export default FlashCardRepository;