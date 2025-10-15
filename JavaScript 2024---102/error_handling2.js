
document.querySelector("#checkbutton").addEventListener("click",function(){
    var num=document.querySelector('#numTextfield').value;

    try{
        if(num<5){
            throw 'input is very low'
        }else if(num>10){
            throw 'input is very high'
        }
    }catch(err){
        console.log(err);
    }
});