function Student(name,age,cgpa,language){
    this.name=name;
    this.age =age;
    this.cgpa=cgpa;
    this.language=language;

    this.display=function(){
        document.write(this.name);
        document.write(this.age);
        document.write(this.cgpa);
        document.write(this.language);

    }

}

var student1=new Student('Zawad Islam Chowdhury',15,5.00,['C','C++','Java','Python']);

var student2=new Student('Awad Islam Chowdhury',13,5.00,['C++','Java','Python','PHP']);
var student3=new Student('Awad Islam Chowdhury',13,5.00,['C++','Java','Python','PHP']);

student1.display();
document.write('<br>');
student2.display();
document.write('<br>');
student3.display()