const input=document.querySelector("input");
input.addEventListener("blur",function(){
    console.log("blur is Occured");
});

input.addEventListener("focus",function(){
    //console.log("focus is Occured");
    input.style.backgroundColor="orange";
});

input.addEventListener("focusin",function(){
    console.log("focusin is Occured");
});

input.addEventListener("focusout",function(){
    console.log("focusout is Occured");
});

