
var number=Number(prompt('Enter the Number: '));
if(number>0){
    console.log('This Number is Positive.')
}

else if(number<0){
    console.log('This Number is Negative.')
}

else{
    console.log('This Number is Zero.') 
}



// OR

var num=parseInt(prompt('Enter the a Number: '));
var result= num>0 ? 'Positive': num<0? 'Negative': 'Zero';
document.write(result)

