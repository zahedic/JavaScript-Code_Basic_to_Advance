// Task - Write a program that will print sum of all the number that are divisible by 3 and 5 from 1-100
num=parseInt(prompt('Enter the Number: '));
var i=1;
var sum =0;

while(i<=num){
    if(i%3==0 && i%5==0){
        sum = sum + i;
    }
    
    i=i+1;  
}

document.write('Total Number: ', sum);

