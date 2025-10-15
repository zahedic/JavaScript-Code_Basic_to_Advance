class Player{
    #name;
    #age;
    constructor(name,age){
        this.#name=name;
        this.#age=age;
    }
    getPlayerDetails(){
        return `${this.#name} is ${this.#age} years old`;
    }
}

class Cricketer extends Player{
    #centuries;
    constructor(name,age,centuries){
        super(name,age);
        this. #centuries= centuries;
    }
}

class Footballer extends Player{
    #goals;
    constructor(name,age,goals){
        super(name,age);
        this.#goals=goals;
    }
}

const player1=new Cricketer('Sakib',36,15);
const player2=new Cricketer('Sakib',36,15);

console.log(player1.getPlayerDetails());
console.log(player2.getPlayerDetails());