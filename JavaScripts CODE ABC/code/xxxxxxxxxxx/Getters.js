class Computer{
    constructor(name,model){
        this.name=name;
        this.model=model;
    }
    aboutComputer(){
        console.log(`This Computer name is ${this.name} and the model is ${this.model}`)
    }
    get computerName(){
        return this.name;
    }
    set computerName(value){
        this.name=value;
    }
}
const Apple=new Computer('Apple','MacBook Air 13" M1 Chip')
Apple.computerName='Samsung'
console.log(Apple.computerName)
console.log(Apple)