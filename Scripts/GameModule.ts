import { Card } from "./CardModule.js"

export enum Levels{
    Medium = 2,
    Hard = 3
}

export class Game{
    CardList: Card[];
    Level: Levels;
    Timing: Date;
    ProgressVal: number;
    static NumberOfCards: number = 11;
    constructor(level: string){
        this.CardList = [];
        this.Level = Levels[level as keyof typeof Levels];
        this.ProgressVal = 0;
        this.Timing = new Date();
    }
    GetRandomIndentifier(): number{
        let ID = Math.floor(Math.random() * Game.NumberOfCards);
        let founded = this.CardList.some(c=> c.Identifier === ID);
        if(founded){
            let len = this.CardList.filter(c=> c.Identifier === ID).length;
            return len < this.Level ? ID : this.GetRandomIndentifier()
        }
        else
            return ID;
    }
    GenerateCards(){
        for(let i= 0; i < Game.NumberOfCards * this.Level; i++){    
            let ID = this.GetRandomIndentifier();
            this.CardList.push(new Card(`images/${ID}.jpg`,ID));
        }
    }


}