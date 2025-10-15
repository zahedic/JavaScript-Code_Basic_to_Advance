var Num_Of_Won=0;
var Num_Of_Lost=0;



for(var i=1;i<=5;i++){
    var Guess_Number = parseInt(prompt('Enter the Number from 1 to 5: '));

    var RandomNumber = Math.floor(Math.random()*5) + 1;
    
    if(Guess_Number==RandomNumber){
        document.write('You have Won. This Number is : '+ RandomNumber);
        document.write('<br>');
        //Num_Of_Won++;
       

    }
    else{
        document.write('You have Lost' + RandomNumber);
        document.write('<br>');
        //Num_Of_Lost++;
        
    } 


}







