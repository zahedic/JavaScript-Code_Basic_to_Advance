class Phone{
    constructor(name,call,message){
        this.name=name;
        this.call=call;
        this.message=message;
     
    }

}

class Samsung extends Phone{
    constructor(name,call,message,photo_quality,config_system){
        super(name,call,message);
        this.photo_quality=photo_quality;
        this.config_system=config_system;

    }
    photo_quality(){
        return `Photo Quaility is the Best.`
    }
}


class iPhone extends Phone{
    constructor(name,call,message,photo_quality,config_system){
        super(name,call,message,call,message);
        this.photo_quality=photo_quality;
        this.config_system=config_system;

    }
    config_system(){
        return `Configaration system is the best.`
    }
}

s1=new Samsung('Samsung','message','photo','strong');
console.log(s1.name);
console.log(s1.photo_quality);