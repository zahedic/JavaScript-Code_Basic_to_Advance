const House_Rent=function(amount){
    this.amount=amount;
}
House_Rent.prototype.House_Rent_Increment_by_Yearly=function(){
    this.amount +=1000;
    console.log(`next year my house rent will be ${this.amount}`);
}
House_Rent.prototype.House_Rent_Decrement_by_Yearly=function(){
    this.amount -=1000;
    console.log(`next year my house rent will be ${this.amount}`);
}

const myHouse= new House_Rent(20000)
console.log(myHouse)
myHouse.House_Rent_Increment_by_Yearly();
myHouse.House_Rent_Increment_by_Yearly();
myHouse.House_Rent_Increment_by_Yearly();
console.log(myHouse)
myHouse.House_Rent_Decrement_by_Yearly();
myHouse.House_Rent_Decrement_by_Yearly();
myHouse.House_Rent_Decrement_by_Yearly();
myHouse.House_Rent_Decrement_by_Yearly();
myHouse.House_Rent_Decrement_by_Yearly();
console.log(new Array);