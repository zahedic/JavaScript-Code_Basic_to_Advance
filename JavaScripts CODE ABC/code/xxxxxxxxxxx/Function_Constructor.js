const Computer=function(name,model){
    this.name=name;
    this.model=model;

    this.about_Computer=function(){
        console.log(`this computer name is ${this.name} and the model is ${this.model}`)
    }

}

const Apple=new Computer('Apple','MacBook Air 13" M1 Chip')
const Lenovo=new Computer('Lenovo','IdeaPad Flex 5 14ALC7')
const Dell=new Computer('Dell',' Inspiron 3530')

console.log(Apple)
console.log(Lenovo)
console.log(Dell)
Apple.about_Computer()
Lenovo.about_Computer()
Lenovo.about_Computer()

