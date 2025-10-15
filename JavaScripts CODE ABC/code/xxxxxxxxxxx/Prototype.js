/*
const arr=[1,2,3,4,5,6,7,8,9,10]
const evenNumber=arr.filter(element=>element%2===0);
console.log(evenNumber)
*/


Array.prototype.filter=function(){
    let arr=[];

    for(let i=0; i<this.length; i++){
      if(this[i]%2===0){
        arr.push(this[i]);
      }
    }
    return arr
}

console.log([1,2,3,4,5,6,7,8,9,10].filter())


console.log(computer)
console.log(dell.__proto__)
