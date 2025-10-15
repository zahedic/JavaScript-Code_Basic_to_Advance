class Computer{
    constructor(name,model){
        this.name=name;
        this.model=model;
    }

    aboutComputer(){
        console.log(`This Computer name is ${this.name} and the model is ${this.model}`)
    }

    static sayAboutComputer=function(){
        console.log('This is Computer');
    }
}

const Apple=new Computer('Apple','MacBook Air 13" M1 Chip')
Computer.sayAboutComputer()
console.log(Apple)
