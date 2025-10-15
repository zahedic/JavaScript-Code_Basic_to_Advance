let name='Sakib Al Hasan';
let birthDay='1990-05-30';
let montlySalary=200000;
let noOfMonth=12;

function calculator_age(dob){
    const deff_ms=Date.now()-new Date(dob).getTime();
    const age_dt=new Date(diff_ms);

    return Math.abs(age_dt.getUTCFullYear()-1970);
    
    }
    function getSalary(montlySalary,noOfMonths){
        return (montlySalary*noOfMonth).toLocaleString();
    }


console.log(calculator_age(birthDay));
console.log(getSalary(montlySalary,noOfMonth));
