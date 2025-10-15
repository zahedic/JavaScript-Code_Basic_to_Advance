class Human{
    constructor(name){
        this.name=name;
        this.arms=2;
        this.legs=2;
    }
}

class Baby extends Human{
    constructor(name){
        super(name);
        this.cute=true;
    }
    cry(){
        return `Waa Waa!`
    }
}

class Teenager extends Human{
    constructor(name){
        super(name);
        this.emotional=true;
    }

    crush(){
        return `I have a crush on...`
    }
}

const human1=new Baby('Tamim Ikbal',2,2);
console.log(human1.name)