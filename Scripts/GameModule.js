import { Card } from "./CardModule.js";
export var Levels;
(function (Levels) {
    Levels[Levels["Medium"] = 2] = "Medium";
    Levels[Levels["Hard"] = 3] = "Hard";
})(Levels || (Levels = {}));
export class Game {
    constructor(level) {
        this.CardList = [];
        this.Level = Levels[level];
        this.ProgressVal = 0;
        this.Timing = new Date();
    }
    GetRandomIndentifier() {
        let ID = Math.floor(Math.random() * Game.NumberOfCards);
        let founded = this.CardList.some(c => c.Identifier === ID);
        if (founded) {
            let len = this.CardList.filter(c => c.Identifier === ID).length;
            return len < this.Level ? ID : this.GetRandomIndentifier();
        }
        else
            return ID;
    }
    GenerateCards() {
        for (let i = 0; i < Game.NumberOfCards * this.Level; i++) {
            let ID = this.GetRandomIndentifier();
            this.CardList.push(new Card(`images/${ID}.jpg`, ID));
        }
    }
}
Game.NumberOfCards = 11;
