 export function filterByField<T, K extends keyof T>(
    items: T[],
    field: K,
    searchtext: string
): T[] {
    const normalizedSearch = searchtext.toLowerCase().trim();

    return items.filter((item) => {
        return String(item[field])
            .toLowerCase()
            .includes(normalizedSearch);
    });
}
export function sortByField<T, K extends keyof T>(
    items: T[],
    field: K
): T[] {
    return [...items].sort((a, b) => {
        const valueA = a[field];
        const valueB = b[field];

        if (typeof valueA === "number" && typeof valueB === "number") {
            return valueA - valueB;
        }

        return String(valueA).localeCompare(String(valueB));
    });
}
export function shouldHideNoResults(resultCount: number): boolean {
    return resultCount > 0;
}