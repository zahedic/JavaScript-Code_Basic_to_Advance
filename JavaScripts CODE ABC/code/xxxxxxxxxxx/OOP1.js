class Employee{
    constructor(id,name,position,salary){
        this.id=id
        this.name=name
        this.position=position
        this.salary=salary
        
    }
    salaryStatus(){
        return (`${this.name} salary is ${this.salary}`)
    }
    positionStatus(){
        return(`${this.name} is a ${this.position}`)
    }

}

emp1=new Employee(101,'Sajjad Khan','Officer',25500);
emp2=new Employee(102,'Umma Amina Khanm','Officer',23500);

console.log(emp1);
console.log(emp1.salaryStatus())
console.log(emp1.positionStatus())

