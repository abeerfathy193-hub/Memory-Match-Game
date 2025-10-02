export class Card {
    constructor(img, id) {
        this.Img = img;
        this.Identifier = id;
        this.IsFlipped = false;
        this.IsMatched = false;
    }
    Equals(card) {
        return this.Identifier === card.Identifier;
    }
}
