# 🧩 TypeScript Filter Persons Task

This project is an introduction to **TypeScript advanced typing concepts**, including union types, function overloading, and utility types. It demonstrates how to build a type-safe filtering system for different user roles.

---

## 🚀 Project Overview

The goal of this task is to implement a `filterPersons` function that filters a list of people based on their type (`user` or `admin`) and additional filtering criteria.

The function must:
- Return `User[]` when filtering users
- Return `Admin[]` when filtering admins
- Allow partial filtering based on properties (excluding `type`)
- Enforce strict TypeScript type safety

---

## 🛠️ Features

- Filter users and admins separately
- Strongly typed function overloads
- Partial filtering support
- Exclusion of `type` field from filter criteria
- Type-safe return values depending on input

---

## 📁 Project Structure


typescript-task/
│
├── index.ts # Main TypeScript implementation
├── index.js # Compiled JavaScript output
├── tsconfig.json # TypeScript configuration
└── package.json # Project dependencies


---

## 🧠 Concepts Learned

### 1. Union Types
Used to represent multiple possible data types:
```ts id="union"
User | Admin 

2. Function Overloading

Enables different return types based on input arguments:

function filterPersons(...): User[];
function filterPersons(...): Admin[];

3. Utility Types
Partial<T> → makes all properties optional
Omit<T, K> → removes specific properties from a type


4. Type Narrowing

Used to safely distinguish between User and Admin:

if (person.type !== personType) return false;


5. TypeScript vs JavaScript
TypeScript checks types during development
JavaScript runs without type checking


▶️ How to Run the Project
1. Install dependencies
npm install

2. Compile TypeScript
npx tsc
3. Run JavaScript output
node index.js


📌 Example Usage
const result = filterPersons(data, "user", { name: "John" });
console.log(result);

📤 Output Example
[
  { id: 1, name: 'John', email: 'john@mail.com', type: 'user' }
]

[
  { id: 2, name: 'Jane', role: 'manager', type: 'admin' }
]
🔄 Future Improvements
Remove any and make filtering fully type-safe
Add generic version of filterPersons
Add deep filtering (nested objects)
Add sorting and pagination
Convert into reusable utility library


👨‍💻 Author

Built as part of a TypeScript learning exercise focused on type safety and function design patterns by OgheneCodes.

📜 License

Free for educational use.


---

If you want next step, I can help you :contentReference[oaicite:0]{index=0} or show you how to :contentReference[oaicite:1]{index=1}.