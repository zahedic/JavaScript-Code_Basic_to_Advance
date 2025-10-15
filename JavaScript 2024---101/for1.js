var num1=parseInt(prompt('Enter the Starting Number: '));
var num2=parseInt(prompt('Enter the Last Number: '));
var sum=0;
for(var x = num1; x<=num2; x++){
    sum = sum + x;
}
document.write('Total Number: ',sum);
