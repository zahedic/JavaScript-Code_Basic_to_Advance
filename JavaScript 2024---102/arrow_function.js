

/*
function display1(){
    console.log('I am display1')
}
const display2=()=>{
    console.log('I am display2')
}
display1();
display2();
*/



/*
function add1(num1,num2){
    return num1+num2;
}

const add2=(num1,num2)=> num1 + num2;

console.log(add1(10,20));

console.log(add2(10,20));
*/


/*

function add1(num1,num2){
    return num1+num2;
}
const add2=(num1,num2)=>{
    num1 + num2;
}
console.log(add1(10,20));
console.log(add2(10,20));

*/


var students=[
    {
        id : 101,
        name : 'Zawad Islam Chodhury',
        gpa : 4.00,
        pass_year: 2020
    },

    {
        id: 102,
        name : 'Awad Islam Chowdhury',
        gpa : 4.00,
        pass_year: 2020
    },

    {
        id : 103,
        name : 'Sajjad Khan',
        gpa: 3.00,
        pass_year: 2020
    }

]






function studentNames(){
    students.filter(function(x){
        return x.gpa >3
    }).map(function(y){
        return y.name;
    });
}
console.log(studentNames())
