// 2+4+6+8 .....................+ n

var num=parseInt(prompt('Enter the Number: '))
var i=2;
var sum =0;


while(i<=num){
    sum = sum + i;
    i=i+2
}

document.write('Total Number: ', sum);

