/*
alert('Wrong Data Input here!');

confirm('Are you sure want to delete this data?');

*/
/*

function deleteSomething(){
    let value=confirm('Do you want to delete data?');
    if(value){
        document.write('Successfully Delete data.');
    }else{
        document.write('Not Deleted data');
    }
}

deleteSomething();

*/






function welcomeMessage(){
    var h1=document.createElement('h1');
    let text;
    var name=prompt('Enter You name: ');
    if(name==null || name==''){
        text='No ';
    }else{
        text='Welcome to '+name;
    }

var textNode=document.createTextNode(text);
h1.appendChild(textNode);
document.body.appendChild(h1);

}
welcomeMessage();

