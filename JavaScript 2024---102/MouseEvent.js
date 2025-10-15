



/*
console.clear();
const div=document.querySelector('div');

div.addEventListener("click",function(e){
    //console.log(e.target.innerHTML);
    //console.log(e.target.innerText);
    console.log(e.target.innerContent);
});



div.addEventListener("dblclick",function(){
    console.log("dbclick is occurred");
});


div.addEventListener("mousedown",function(){
    console.log("mousedown is occurred");
});


div.addEventListener("mouseup",function(){
    console.log("mouseup is occured ");
});


div.addEventListener("mouseenter",function(){
    console.log("mouseenter is occured ");
});


div.addEventListener("mouseleave",function(){
    console.log("mouseleave is occured ");
});

div.addEventListener("mouseleave",function(){
    console.log("mouseleave is occured ");
});


div.addEventListener("mousemove",function(){
    console.log("mousemove is occured ");
});



div.addEventListener("mousemove",function(e){
    //console.log("mousemove is occured ");
    console.log("clientX= "+e.clientX +"offsetY= "+e.offsetY);
});

*/


const buttons=document.querySelectorAll('.btn');

Array.from(buttons).map((button) => {
    button.addEventListener("click",function(){
        console.log("clicked");
    });
});