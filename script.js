const searchinput=document.getElementById("searchemployee");
const container=document.querySelector(".employee-container ");
const noresult = document.getElementById("noresult");
let employees = [];

async function loadEmployees() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        employees = await response.json();

        displayEmployees(employees);

    } catch (error) {
        console.error("Error:", error);
        container.textContent = "Unable to load employees";
    }
}

function displayEmployees(employeeList) {

    container.innerHTML = "";

    employeeList.forEach((employee) => {

        const card = document.createElement("article");
        card.classList.add("employee-card");

        const name = document.createElement("h3");
        name.textContent = employee.name;

        const id = document.createElement("p");
        id.textContent = `Employee ID: ${employee.id}`;

        const email = document.createElement("p");
        email.textContent = `Email: ${employee.email}`;

        card.append(name, id, email);

        container.appendChild(card);
    });

    noresult.hidden = employeeList.length > 0;
}




searchinput.addEventListener("input",function(){
    const searchtext=searchinput.value.toLowerCase().trim();
    
    const filteredEmployees =employees.filter((employee)=>{
        return employee.name.toLowerCase().includes(searchtext);
    });
    displayEmployees(filteredEmployees);

    
});

loadEmployees();