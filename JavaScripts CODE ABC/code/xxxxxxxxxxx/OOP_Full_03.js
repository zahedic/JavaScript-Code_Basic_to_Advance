class Car{
    constructor(name,tier){
        this.name=name;
        this.tier=tier;
    }
     aboutCar(){
        return `This car name is ${this.name} and have ${this.tier} tier`
    }
}
class Premio extends Car{
    constructor(name,tier,light){
        super(name,tier);
        this.light=light;

    }
   aboutLight(){
    return `This car have ${this.light} light`
   }
    carPrice(quantity){
        let price = 30000;
        let totalPrice = price*quantity;
        
        return `You have to pay ${totalPrice>0? totalPrice:0} for ${quantity?quantity:0} car`
    }
}
let premiof1=new Premio('PremioF1',4,9);
console.log(premiof1);
console.log(premiof1.carPrice(3));

