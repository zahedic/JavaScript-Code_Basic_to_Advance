class Player{
    #name
    #birthDay
    #montlySalary
    #noOfMonths
    constructor(name,birthDay,montlySalary,noOfMonths){
        this.#name=name;
        this.#birthDay=birthDay;
        this.#montlySalary=montlySalary;
        this.#noOfMonths=noOfMonths;
    }

    calculator_age(){
        const deff_ms=Date.now()-new Date(this.#birthDay).getTime();
        const age_dt=new Date(deff_ms);
    
        return Math.abs(age_dt.getUTCFullYear()-1970);
}

    getSalary(){
        return (this.#montlySalary*this.#noOfMonths).toLocaleString();
}

} 


const player1=new Player('Sakib Al Hasan','1987-03-30',200000,12);

const player2=new Player('Tamim','1990-03-30',150000,12);

console.log(player1.calculator_age());
console.log(player1.getSalary());

console.log(player2.calculator_age());
console.log(player2.getSalary());
