const sakib ={
     name:'Sakib Al Hasan',
     birthDay:'1990-05-30',
     montlySalary:200000,
     noOfMonth:12,

     
     calculator_age(){
        const deff_ms=Date.now()-new Date(this.birthDay).getTime();
        const age_dt=new Date(diff_ms);
    
        return Math.abs(age_dt.getUTCFullYear()-1970);

},

    getSalary(){
        return (this.montlySalary*this.noOfMonth).toLocaleString();
       
}

} 

console.log(sakib.calculator_age());
console.log(sakib.getSalary());

