const searchinput=document.getElementById("searchemployee");
const container=document.querySelector(".employee-container ");
const noresult = document.getElementById("noresult");
let employees = [];

async function loadEmployees(){
    try{
        const response = await fetch("employees.json");

        if(!response.ok){
            throw new Error("Failed to load employees");

        }
        employees = await response.json();
        displayEmployees(employees);
    }
    catch(error){
        console.error("Error:",error);
        container.textContent="Unable to load employees";
    }
}


function displayEmployees(employeeList){
    container.innerHTML="";
   employeeList.forEach((employee) => {

    const card = document.createElement("article");

    const name = document.createElement("h3");
    name.textContent = employee.name;

    const id = document.createElement("p");
    id.textContent = `Employee_no: ${employee.id}`;

    const role = document.createElement("p");
    role.textContent = `Role: ${employee.role}`;

    card.append(name, id, role);

    container.appendChild(card);
});

    noresult.hidden=employeeList.length > 0;
}




searchinput.addEventListener("input",function(){
    const searchtext=searchinput.value.toLowerCase().trim();
    
    const filteredEmployees =employees.filter((employee)=>{
        return employee.name.toLowerCase().includes(searchtext);
    });
    displayEmployees(filteredEmployees);

    
});

loadEmployees();