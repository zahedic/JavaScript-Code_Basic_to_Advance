class Student{
    constructor(id,name,ban,eng,math,total){
        this.id=id;
        this.name=name;
        this.ban=ban;
        this.eng=eng;
        this.math=math;
        this.total= this.ban+this.eng+this.math;

    }

    aboutResult(){
        return(`${this.name} has got total ${this.total} Numbers. Congrtulation on your billanint.`)

    }
}

let stu1= new Student(101,'Zawad Islam Chowdhury',90,95,99);
let stu2= new Student(102,'Awad Islam Chowdhury',88,96,98);

console.log(stu1);
console.log(stu1.aboutResult());

console.log(stu2);
console.log(stu2.aboutResult());