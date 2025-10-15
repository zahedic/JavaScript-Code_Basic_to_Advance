/*
const names=['Mahin','Sabbir','Zawad','Awad']
for(let name of names){
    console.log(name)
}
*/
/*
let students ={
    Roll : 101,
    Name : 'Sajjad Khan',
    CGPA : 4.00,
    Passing : 2024
}

for(let st in students){
    console.log(students[st])

}
*/

/*
var numbers=[10,20,30,40,50,60,70,80,90,100]
for(var x=0;x<numbers.length;x++){
    console.log(numbers[x]);
}
*/


var numbers= [10,20,30,40,50,60,70,80,90,100];
console.log(numbers)
numbers.forEach(function(x,index,arr){
    arr[index]=x+5;
})
console.log(numbers);

