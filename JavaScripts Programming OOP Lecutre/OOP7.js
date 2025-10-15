let eid='101';
let name='Sajjad Khan';
let birthday='1990-05-30';
let position='Manager';
let salary=200000;
let nu_of_month = 12

function calculator_age(dob){
    const deff_ms=Date.now()-new Date().getTime();
    const age_dt=new Date(deff_ms);
    return Math.abs(age_dt.getUTCFullYear()-1970);
}

function getSalary(montlySalary,nu_of_month){
    return (montlySalary*nu_of_month).toLocaleString();
}




console.log(calculator_age(birthday));
console.log(getSalary(salary,nu_of_month));


