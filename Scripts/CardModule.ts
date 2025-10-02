export class Card {
    Img: string;
    Identifier: number;
    IsFlipped: boolean;
    IsMatched: boolean;
    constructor(img: string, id: number){
        this.Img = img;
        this.Identifier = id;
        this.IsFlipped = false;
        this.IsMatched = false;
    }
    Equals(card: Card): boolean{
        return this.Identifier === card.Identifier;
    }
}