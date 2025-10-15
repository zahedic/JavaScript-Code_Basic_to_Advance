class Player{
    constructor(name,age,skill){
        this.name=name;
        this.age=age;
        this.skill=skill;
    }

    sayHello(){
        return `Hi I am ${this.name} I am very Interest ${this.skill}`
    }
    
}


const player1=new Player('Sakib',30,'Bowler');
const player2=new Player('Tamim',32,'Bowler');
const player3=new Player('Masrafi',35,'Bowler');

console.log(player1.name);
console.log(player1.sayHello());

