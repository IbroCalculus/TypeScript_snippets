
// NB: Literal Types, Type Aliases, Intersections and Union Types are related concepts in TypeScript. They can be used together to create more expressive and type-safe code. CHECK (literal types.ts, Type aliases.ts, Union types.ts)

/* 

Intersection types allow you to combine multiple types into one type. The operator used is the ampersand (&).

Example:
type Person = {
    name: string;
    age: number;
};

type Employee = {
    employeeId: number;
    department: string;
};

type Staff = Person & Employee;

---------------- Valid --------------
const staff: Staff = {
    name: "Ibrahim",
    age: 30,
    employeeId: 101,
    department: "Engineering"
};


---------------- Invalid --------------
const staff: Staff = {
    name: "Ibrahim",
    age: 30,
    employeeId: 101
};


================================ More Examples of Intersection Types =========================
type Person = {
    name: string;
};

type Employee = {
    employeeId: number;
};

type Developer = {
    programmingLanguage: string;
};

type SoftwareEngineer = Person & Employee & Developer;

const engineer: SoftwareEngineer = {
    name: "Ibrahim",
    employeeId: 101,
    programmingLanguage: "TypeScript"
};



*/