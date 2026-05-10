type User = {
  id: number;
  name: string;
  email: string;
  type: "user";
};

type Admin = {
  id: number;
  name: string;
  role: string;
  type: "admin";
};

// Function oveloads
type UserCriteria = Partial<Omit<User, "type">>;
type AdminCriteria = Partial<Omit<Admin, "type">>;
function filterPersons(
  persons: (User | Admin)[],
  personType: "user",
  criteria: UserCriteria
): User[];

function filterPersons(
  persons: (User | Admin)[],
  personType: "admin",
  criteria: AdminCriteria
): Admin[];

// Function Logic
function filterPersons(
  persons: (User | Admin)[],
  personType: "user" | "admin",
  criteria: UserCriteria | AdminCriteria
): (User | Admin)[] {
  return persons.filter((person) => {
    if (person.type !== personType) return false;

    return Object.entries(criteria).every(([key, value]) => {
      return (person as any)[key] === value;
    });
  });
}

//test code
const data: (User | Admin)[] = [
  { id: 1, name: "John", email: "john@mail.com", type: "user" },
  { id: 2, name: "Jane", role: "manager", type: "admin" },
  { id: 3, name: "Mike", email: "mike@mail.com", type: "user" }
];

const users = filterPersons(data, "user", { name: "John" });
const admins = filterPersons(data, "admin", { role: "manager" });

console.log(users);
console.log(admins);

