class Computer{
    constructor(name,model){
        this.name=name;
        this.model=model;
    }
    aboutComputer(){
        console.log(`This Computer name is ${this.name} and the model is ${this.model}`);
    }
}
class Apple extends Computer{
    constructor(name,model,color){
         super(name,color);
         this.color=color
    }
    aboutComputer(){
        console.log(`This Computer name is ${this.name} and the model is ${this.model} and the color is ${this.color}`)
    }
}
const Apple=new Apple('Apple','Apple X10','Red');
const Apple=new Apple('Apple','Apple X10','Black');
Apple.aboutComputer()

