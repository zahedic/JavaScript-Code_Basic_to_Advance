const details=document.querySelector("details");

details.addEventListener("toggle",function(e){
    console.log(e.target.open);
});