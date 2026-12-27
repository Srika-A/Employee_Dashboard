import type { Employee } from "./types";

export async function fetchEmployees(): Promise<Employee[]> {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch employees");
    }

    const employees: Employee[] = await response.json();

    return employees;
}