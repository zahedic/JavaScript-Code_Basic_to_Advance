const computer=function(){
    console.log(this)
}

const pc= new computer()

const obj={};
obj.name="code ABC";
obj.playList=20;

console.log(obj)


