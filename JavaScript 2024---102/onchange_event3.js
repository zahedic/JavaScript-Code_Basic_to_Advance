const department=document.querySelector("#department");

department.addEventListener("change",handleDepartment);
function handleDepartment(e){
    console.log(e.target.value);
}