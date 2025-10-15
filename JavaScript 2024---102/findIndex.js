let numbers=[9,555,15,50,87];

const evenNumber=(value,index,array)=>{
    if(value%2===0)
        return value;
}

let first_number =numbers.find(evenNumber);
console.log(first_number)
