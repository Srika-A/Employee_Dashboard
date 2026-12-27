import { filterByField, sortByField, shouldHideNoResults } from "./src/utils";
interface Employee {
    id: number;
    name: string;
    email: string;
}

const employees: Employee[] = [
    { id: 1, name: "Arun", email: "arun@gmail.com" },
    { id: 2, name: "Ajay", email: "ajay@gmail.com" },
    { id: 3, name: "Anu", email: "anu@gmail.com" }
];

test("should filter employees by name", () => {
    const result = filterByField(employees, "name", "Arun");

    expect(result).toEqual([
        { id: 1, name: "Arun", email: "arun@gmail.com" }
    ]);
});

test("should return all employees for empty search", () => {
    const result = filterByField(employees, "name", "");

    expect(result).toEqual(employees);
});

test("should return empty array when no employee matches", () => {
    const result = filterByField(employees, "name", "xyz");

    expect(result).toEqual([]);
});
test("should sort employees by name", () => {
    const result = sortByField(employees, "name");

    expect(result.map(employee => employee.name)).toEqual([
        "Ajay",
        "Anu",
        "Arun"
    ]);
});
test("should sort employees by ID", () => {
    const result = sortByField(employees, "id");

    expect(result.map(employee => employee.id)).toEqual([
        1, 2, 3
    ]);
});
test("should return empty array when sorting empty input", () => {
    const result = sortByField([], "name");

    expect(result).toEqual([]);
});
test("should not modify the original employee array", () => {
    const original = [...employees];

    sortByField(employees, "name");

    expect(employees).toEqual(original);
});
test("should ignore extra spaces in search input", () => {
    const result = filterByField(employees, "name", "   Arun   ");

    expect(result).toEqual([
        { id: 1, name: "Arun", email: "arun@gmail.com" }
    ]);
});
test("should show no-results message when no employees match", () => {
    expect(shouldHideNoResults(0)).toBe(false);
});

test("should hide no-results message when employees exist", () => {
    expect(shouldHideNoResults(3)).toBe(true);
});