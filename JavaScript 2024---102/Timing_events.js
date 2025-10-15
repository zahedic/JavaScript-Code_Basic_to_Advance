/*
setTimeout(display,200);
function display(){
    console.log('display function');
}

*/


/*
const saveButton=document.querySelector('.save-btn');
const message =document.querySelector('.message');

saveButton.addEventListener('click',saveUser);
function saveUser(){
    message.textContent='User Registration Successfully';

    setTimeout(()=>{
        message.textContent="";
    },2000);
}

*/


const saveButton=document.querySelector('.save-btn');
const message =document.querySelector('.message');

saveButton.addEventListener('click',displayCount);
function displayCount(){
    let count=1;

    setInterval(()=>{
        count++;
        message.textContent=count;
    },1000);
}