class Student{
    constructor(Name,Depertment,Skill,Experience){
        this.Name=Name;
        this.Depertment=Depertment;
        this.Skill=Skill;
        this.Experience=Experience;
    }

    Details(){
        return `Hi I am ${this.Name}. I am very Interest in ${this.Skill}. I have got ${this.Experience} Experience.`
    }

}

const Student1=new Student('Zawad Islam Chowdhury','CSE','Programming','10 Years');

console.log(Student1.Name);
console.log(Student1.Skill);
console.log(Student1.Details());

