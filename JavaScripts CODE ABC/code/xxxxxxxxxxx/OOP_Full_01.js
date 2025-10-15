class Car{
    constructor(name,tier){
        this.name=name;
        this.tier=tier;
    }
    
    aboutCar(){
        return `This car name is ${this.name} and have ${this.tier} tier`
    }

}


const ferrari=new Car('BMW',4);
console.log(ferrari)
console.log(ferrari.aboutCar())
