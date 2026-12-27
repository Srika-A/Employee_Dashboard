import type { Employee } from "./types";
import { fetchEmployees } from "./data";
import { filterByField, shouldHideNoResults } from "./utils";
const searchinput=document.getElementById("searchemployee");
if(!(searchinput instanceof HTMLInputElement))
{
    throw new Error("searchinput is not an HTMLInputElement");
}
function getRequiredElement(selector: string): HTMLElement {
    const element = document.querySelector<HTMLElement>(selector);

    if (element === null) {
        throw new Error(`Element not found: ${selector}`);
    }

    return element;
}
const container = getRequiredElement(".employee-container");

const noresult = getRequiredElement("#noresult");

let employees: Employee[] = [];

async function loadEmployees(): Promise<void> {
    try {
        employees = await fetchEmployees();

        displayEmployees(employees);
    } catch (error) {
        console.error("Error:", error);
        container.textContent = "Unable to load employees";
    }
}

function displayEmployees(employeeList: Employee[]): void {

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

    noresult.hidden = shouldHideNoResults(employeeList.length);
}

searchinput.addEventListener("input", function () {

    const searchtext = searchinput.value;
    const filteredEmployees = filterByField(
        employees,
        "name",
        searchtext
    );

    displayEmployees(filteredEmployees);

});
loadEmployees();