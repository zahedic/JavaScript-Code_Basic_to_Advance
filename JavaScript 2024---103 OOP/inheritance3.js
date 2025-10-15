class Human{
    constructor(name){
        this.name=name;
        this.arms=2;
        this.legs=2;
    }
}

/*
class Baby{
    constructor(name){
        this.name=name;
        this.arms=2;
        this.legs=2;
        this.cute=true;

    }
    cry(){
        return 'Waa waa';
    }
}
*/


class Baby extends Human{
    constructor(name){
        super();
        this.cry=true;
    }
   
    cry(){
        return 'Waa waa!'
    }

}


const moto =new Baby('moto');
console.log(moto.name);



