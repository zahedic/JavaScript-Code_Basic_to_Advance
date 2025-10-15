class Computer{
    constructor(name,model){
        this.name=name;
        this.model=model;
    }
    aboutComputer(){
        console.log(`This computer name is ${this.name} and the model is ${this.model}`);
    }
}
const Apple=new Computer('Apple','MacBook Air 13" M1 Chip')
console.log(Apple)
Apple.aboutComputer()
