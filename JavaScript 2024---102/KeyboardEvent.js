const textarea=document.querySelector('textarea');

/*
textarea.addEventListener('keydown',function(){
    console.log('keydown');
});


textarea.addEventListener('keypress',function(){
    console.log('keypress');
});
*/

textarea.addEventListener('keyup',function(e){
    //console.log(e.code);
    if(e.shiftKey){
        console.log("Shift"+e.key);
    }
    else{
        console.log(e.key);
    }
   
});