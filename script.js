const searchinput=document.getElementById("searchemployee");
const employees=document.querySelectorAll(".employee-container article");
const noresult = document.getElementById("noresult");
searchinput.addEventListener("input",function(){
    const searchtext=searchinput.value.toLowerCase().trim();
    let found=false;

    employees.forEach(function(employee){
        const name=employee.querySelector("h3").textContent.toLowerCase();

        if(name.includes(searchtext)){
            employee.hidden =false;
            found=true;
        }
        else{
            employee.hidden=true;
        }
       
    });
    if (!found && searchtext !== "") {
    noresult.hidden = false;
} else {
    noresult.hidden = true;
}

    
});