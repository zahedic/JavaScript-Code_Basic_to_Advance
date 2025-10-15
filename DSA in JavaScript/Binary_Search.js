function binary_search(array,item,left,right){
    while (left<=right){
        mid=left+(right+left)/2

    if (array[mid]==item){
        return mid;
    }
    else if (array[mid]<item){
        left=mid+1;
    }
    else{
        right=mid-1;
    }
        
    }
    return -1
}


let array=[3,15,27,29,31,45,55,66,75,85,99,100];

let item=parseInt(prompt('Enter the Number'));

let result=binary_search(array,item,0,(array.length)-1);

if (result!=-1){
    console.log('Element is present at index',result) ;
} 
    
else{
    console.log('Element is not present at index');
}
