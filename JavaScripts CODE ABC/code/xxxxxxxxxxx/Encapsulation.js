class Computer{
    #warenty
    constructor(name,model,warenty){
        this.name=name;
        this.model=model;
        this.#warenty=warenty;

    }
    aboutComputer(){
        this.#aboutWarenty()
        console.log(`This Computer name is ${this.name} and the model is ${this.model}`)
    }
 
    #aboutWarenty(){
        console.log(`${this.#warenty} year of warenty provide Apple`)
    }

}
let Apple=new Computer('Apple','Apple X10',3)
console.log(Apple.name)
console.log(Apple.model)
console.log(Apple.warenty)
Apple.aboutComputer()
Apple.aboutWarenty()

