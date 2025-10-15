class Crickeket{
    #name;
    #age;
    #centuries;

    constructor(name,age,centuries){
        this.#name=name;
        this.#age=age;
        this.#centuries=centuries;
    }

    getPlayerDetails(){
        return `${this.#name} is ${this.#age} year old`;
    }

}   
class Footballer{
    #name;
    #age;
    #goals;

    constructor(name,age,goals){
        this.#name=name;
        this.#age=age;
        this.#goals=goals;
    }
    getPlayerDetails(){
        return `${this.#name} is ${this.#age} years old`;
    }

}

