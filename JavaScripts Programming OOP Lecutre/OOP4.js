class Phone{
    constructor(call,message,photo_quality,config_system){
        this.call=call;
        this.message=message;
        this.photo_quality=photo_quality;
        this.config_system=config_system;
        
    }

}

class Samsung{
    constructor(call,message,photo_quality,config_system){
        this.call=call;
        this.message=message;
        this.photo_quality=photo_quality;
        this.config_system=config_system;

    }
    photo_quality(){
        return `Photo Quaility is the Best.`
    }
}


class iPhone{
    constructor(call,message,photo_quality,config_system){
        this.call=call;
        this.message=message;
        this.photo_quality=photo_quality;
        this.config_system=config_system;

    }
    config_system(){
        return `Configaration system is the best.`
    }
}

p1=new Phone('call','message','photo','strong');
console.log(p1.config_system);