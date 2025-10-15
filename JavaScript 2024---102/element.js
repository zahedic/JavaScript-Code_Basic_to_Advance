var heading3=document.createElement("h1");
var text=document.createTextNode("This is heading");

heading3.appendChild(text);
var myDiv=document.getElementById("my-div");
myDiv.appendChild(heading3);

var heading2=document.getElementsByTagName("h1")[1];
myDiv.removeChild(heading2);


var heading4=document.createElement("h1");
var text4=document.createTextNode("This is heading4");
heading4.appendChild(text4);

var heading1=document.getElementsByTagName("h1")[1];
myDiv.insertBefore(heading4,heading1);

