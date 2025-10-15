
for(var i=0;i<3;i++){
    document.querySelectorAll(".myButton")[i].addEventListener("click",function(){
        var text=this.innerHTML;
        console.log(text);


        switch(text){

            case "Bangla Song":
                var audio=new Audio("sound/Bangla.mp4");
                audio.play();
                break;


            case "Hindi Song":
                var audio=new Audio("sound/Hindi.mp4");
                audio.play();
                break;

            case "English Song":
                var audio=new Audio("sound/English.mp4");
                audio.play();
                break;

        }



    });
    
    
    function playAnimation(text){
        var selectButton= document.querySelector("."+text);
        selectButton.classList.add("anim");
    
    }
    
    setTimeout(function(){
        selectButton.classList.remove("anim");
    },1000);
    
}



