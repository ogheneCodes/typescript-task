"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Function Logic
function filterPersons(persons, personType, criteria) {
    return persons.filter((person) => {
        if (person.type !== personType)
            return false;
        return Object.entries(criteria).every(([key, value]) => {
            return person[key] === value;
        });
    });
}
//test code
const data = [
    { id: 1, name: "John", email: "john@mail.com", type: "user" },
    { id: 2, name: "Jane", role: "manager", type: "admin" },
    { id: 3, name: "Mike", email: "mike@mail.com", type: "user" }
];
const users = filterPersons(data, "user", { name: "John" });
const admins = filterPersons(data, "admin", { role: "manager" });
console.log(users);
console.log(admins);
//# sourceMappingURL=index.js.map