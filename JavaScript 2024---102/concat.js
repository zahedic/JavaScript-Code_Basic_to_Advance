/*
function addNumbers(a,b,c,d){
    return a+b+c+d;
}


let num1=[10,20,30,40]
let num2=[60,70,80,90]
let sum=num1.concat(num2)
console.log(sum)
*/

/*
function addNumbers(a,b,c,d){
    return a+b+c+d;
}


let num1=[10,20,30,40]
let num2=[60,70,80,90]
let sum=[...num1,...num2];
console.log(sum)
*/


let info1={
    eid: 101,
    name: 'Zahedul Islam Chowdhry'
}

let info2={
    Joining_date: '10 June 2024',
    salary: 65500
}

let information={...info1,...info2}
console.log(information)
