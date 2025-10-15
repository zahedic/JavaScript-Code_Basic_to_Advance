class Car{
    constructor(name,tier){
        this.name=name;
        this.tier=tier;
    }
    
    aboutCar(){
        return `This car name is ${this.name} and have ${this.tier} tier`
    }

    static staticMethod(){
        return `You could not access this in instance.`
    }

    get getName(){
        return `The car name is ${this.name}`
    }

    set setName(value){
        this.name=value;
    }


}


const BMW =new Car('BMW',4);
console.log(BMW)
console.setName='Toyota'
console.log(BMW.settName)


