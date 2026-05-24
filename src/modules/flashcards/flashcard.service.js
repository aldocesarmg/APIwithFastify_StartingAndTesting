class FlashCardService {
    constructor(repository) {
        this.repository = repository;
    }

    async createFlashcard(data) {
        return this.repository.createFlashcard(data);
    }
}

export default FlashCardService;