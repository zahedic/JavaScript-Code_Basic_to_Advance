/*
let numbers=[10,20,30,40,50,60,70,80,90,100]

let [num1,num2,num3,...p]=numbers
console.log(numbers)
console.log(p)
*/


/*

let a=10, b=20;
[a,b] = [b,a]
console.log(a)
console.log(b)

*/



const student=({roll,name,gpa,pass_year})=>{
    console.log(`${roll},${name}`)
}


const studentInfo={
    roll: 101,
    name: 'Zawad Islam Chowdhury',
    gpa:5.00,
    pass_year:2024,
    subject:{
        bangla:86,
        english:97,
        math:95
    }
}


const{roll,name,gpa,pass_year} = studentInfo


console.log(bangla);
