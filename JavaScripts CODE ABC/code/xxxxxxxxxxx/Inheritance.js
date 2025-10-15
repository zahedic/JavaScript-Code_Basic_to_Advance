class Computer{
    constructor(name,model){
        this.name=name;
        this.model=model;       
    }
    aboutComputer(){
        console.log(`This Computer name is ${this.name} Model : ${this.model} `);
    }
}
class Apple extends Computer{
    constructor(name,model,warenty){
        super(name,model);
        this.warenty=warenty;
    }    
    aboutWarenty(){
        console.log(`${this.name} provider ${this.warenty} years of warenty.`);
    }
    
}
let Apple=new Apple('Apple','MacBook Air 13" M1 Chip',3);
Apple.aboutComputer();
Apple.aboutWarenty();
