const Computer={
    name:'',
    model:'',
    aboutComputer(){
        console.log(`This Computer name is ${this.name} and the model is ${this.model}`)
    }

}

let dell=Object.create(Computer)
dell.name='Dell';
dell.model='Dell X10';
dell.aboutComputer()
console.log(dell)

let HP=Object.create(Computer)
HP.name='HP';
HP.model='HP X10';
HP.aboutComputer()
console.log(HP)

