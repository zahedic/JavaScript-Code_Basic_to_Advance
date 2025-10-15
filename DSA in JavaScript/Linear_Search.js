function linear_search(array,num,item){
    for (let i=0; i < num; i++) {
        if (array[i] == item) {
            return i;
        }  
    }
    return -1;
}
let array=[3,15,22,35,47,59,67,74,82,95,100];
let num=array.length;
let item=parseInt(prompt('Enter the Number'));
let index=linear_search(array,num,item);
if(index==-1){
    console.log('Item is not found');
}
else{
    console.log('Item is found at index',index);
}