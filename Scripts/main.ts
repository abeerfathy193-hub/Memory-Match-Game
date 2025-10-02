import { Game, Levels } from "./GameModule.js"

const BackImg = "images/back.jpg"
let StartGame:Game;
let FlippedCard1:HTMLImageElement| undefined, FlippedCard2: HTMLImageElement| undefined = undefined; 

onload = function(){
    const btns = document.getElementsByTagName("button");
    for(var i = 0; i< btns.length; i++){
        btns[i]!.addEventListener("click", SelectLevel);
    }
}

function SelectLevel(e: Event){
    debugger
    document.getElementsByTagName("audio")[0]?.play();

    const btn = e.target as HTMLButtonElement;
    StartGame = new Game(btn.id);
    StartGame.GenerateCards();
    DrawCards();

    document.getElementById("Section1")?.setAttribute("hidden","");
    document.getElementById("Section2")?.removeAttribute("hidden");
}

function DrawCards(){
    debugger
    const Imgs = document.getElementById("imgsId");
    for(let i= 0; i < StartGame.CardList.length; i++){
        const div = document.createElement("div");
        div.classList.add("col-lg-2","col-md-3","col-4");
        div.style.height = "130px";
        const img = document.createElement('img');                
        img.src = BackImg;            
        img.classList.add("img-fluid")
        img.dataset.index = `${i}`;
        img.addEventListener("click", FlippingCard)
        div.appendChild(img);            
        Imgs?.appendChild(div);
    }
}

async function FlippingCard(e: Event){
    debugger
    const CurrentCard = e.target as HTMLImageElement;
    const CurrentIndex = GetIndexOfImg(CurrentCard);
    if(CurrentIndex != -1){
        if(!(StartGame.CardList[CurrentIndex]!.IsFlipped)){
            PlaySound("audio/flip.mp3");
            CurrentCard.src = StartGame.CardList[CurrentIndex]!.Img;
            StartGame.CardList[CurrentIndex]!.IsFlipped = true;
            if(StartGame.Level === Levels.Medium)
                await MediumMode(CurrentIndex, CurrentCard);
            else
                await HardMode(CurrentIndex, CurrentCard);
        }
    }
}

function GetIndexOfImg(img: HTMLImageElement): number{
    if(img.dataset.index !== undefined)
        return parseInt(img.dataset.index);
    return -1;
}

function MediumMode(CurrentIndex: number, CurrentCard: HTMLImageElement){
    return new Promise<void>((resolve, reject)=>{
        setTimeout(() => {
            if(FlippedCard1 !== undefined){
            const FlippedIndex1 = GetIndexOfImg(FlippedCard1);
            if(FlippedIndex1 != -1){
                if(StartGame.CardList[CurrentIndex]!.Equals(StartGame.CardList[FlippedIndex1]!))
                    IsMatched([CurrentIndex, FlippedIndex1]);
                else
                    IsnotMatched([CurrentIndex, FlippedIndex1], CurrentCard);
                }
            }
            else
                FlippedCard1 = CurrentCard;
            resolve();
        }, 300);
    });
}

function HardMode(CurrentIndex: number, CurrentCard: HTMLImageElement){
    return new Promise<void>((resolve, reject)=>{
        setTimeout(() => {
            if(FlippedCard1 !== undefined){
                const FlippedIndex1 = GetIndexOfImg(FlippedCard1);
                if(FlippedCard2 !== undefined){
                    const FlippedIndex2 = GetIndexOfImg(FlippedCard2);
                    if(FlippedIndex1 != -1 && FlippedIndex2 != -1){
                        if(StartGame.CardList[CurrentIndex]!.Equals(StartGame.CardList[FlippedIndex1]!) && StartGame.CardList[CurrentIndex]!.Equals(StartGame.CardList[FlippedIndex1]!))
                            IsMatched([CurrentIndex, FlippedIndex1, FlippedIndex2]);
                        else
                            IsnotMatched([CurrentIndex, FlippedIndex1, FlippedIndex2], CurrentCard);
                    }
                }
                else{
                    if(!(StartGame.CardList[CurrentIndex]!.Equals(StartGame.CardList[FlippedIndex1]!)))
                        IsnotMatched([CurrentIndex, FlippedIndex1], CurrentCard);
                    else
                        FlippedCard2 = CurrentCard;
                }
            }
            else
                FlippedCard1 = CurrentCard;
            resolve();
        }, 500);
    });
}

function IsMatched(Indexes: number[]){
    PlaySound("audio/good.mp3");
    for(let index of Indexes){
        StartGame.CardList[index]!.IsMatched = true;
    }
    FlippedCard1 = undefined;
    FlippedCard2 = undefined;
    CalculateProgressValue();
}

function IsnotMatched(Indexes: number[], CurrentCard: HTMLImageElement){
    PlaySound("audio/fail.mp3");
    CurrentCard.src = BackImg;
    if(FlippedCard1 !== undefined)
        FlippedCard1.src = BackImg;
    if(FlippedCard2 !== undefined)
        FlippedCard2.src = BackImg;
    for(let index of Indexes){
        StartGame.CardList[index]!.IsFlipped = false;
    }
    FlippedCard1 = undefined;
    FlippedCard2 = undefined;
}

function CalculateProgressValue(){
    debugger
    StartGame.ProgressVal = ((StartGame.CardList.filter(c=> c.IsMatched).length) / (Game.NumberOfCards * StartGame.Level)) * 100;
    document.getElementById("OuterProgressBar")!.setAttribute("aria-valuenow", StartGame.ProgressVal.toFixed(1));
    document.getElementById("ProgressBar")!.innerHTML = StartGame.ProgressVal.toFixed(1)+"%";
    document.getElementById("ProgressBar")!.style.width = StartGame.ProgressVal.toFixed(1)+"%";
    if(StartGame.ProgressVal == 100) IsWinner();
}
function IsWinner(){
    document.getElementsByTagName("audio")[0]!.pause();
    PlaySound("audio/game-over.mp3");
    const EndTime = new Date();
    const Minutes = Math.floor((EndTime.getTime() - StartGame.Timing.getTime()) / 60000);
    console.log(`Timing: ${Minutes} m`);
    document.getElementById("ModalId")!.style.display = "block";
    document.getElementById("ModalId")!.getElementsByTagName("p")[1]!.innerHTML = `Timing: ${Minutes} m`;
    document.getElementById("ModalId")!.getElementsByTagName("button")[0]?.addEventListener("click", ()=> {document.getElementById("ModalId")!.style.display = "none"});
    document.getElementById("ModalId")!.getElementsByTagName("button")[1]?.addEventListener("click", ()=> {location.reload()});
}

function PlaySound(Src: string){
    document.getElementsByTagName("audio")[1]!.src = Src;
    document.getElementsByTagName("audio")[1]!.play();
}

