const input=document.querySelector('input');
const p=document.querySelector("p");


input.addEventListener('copy',function(){
    p.innerHTML="You have copied";
    //console.log('you have copied');
});


input.addEventListener('cut',function(){
    p.innerHTML="You have cut";
    //console.log('you have cut');
});


input.addEventListener('paste',function(){
    p.innerHTML="You have paste";
    //console.log('you have paste');
});

 