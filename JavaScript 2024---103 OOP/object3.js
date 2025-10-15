function Student(name,age,cgpa,language){
    this.name=name;
    this.age =age;
    this.cgpa=cgpa;
    this.language=language;
  

}


var student1=new Student('Zawad Islam Chowdhury',15,5.00,['C','C++','Java','Python']);
var student2=new Student('Awad Islam Chowdhury',13,5.00,['C++','Java','Python','PHP']);

 

document.write(student1.name);
document.write(student1.age);
document.write(student1.cgpa);
document.write(student1.language);