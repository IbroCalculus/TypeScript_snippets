
// NB: Literal Types, Type Aliases, Intersections and Union Types are related concepts in TypeScript. They can be used together to create more expressive and type-safe code. CHECK (literal types.ts, Type aliases.ts, Union types.ts)

/* Union Types 
A union type allows a variable to accept multiple possible types or values. The union operator is the pipe symbol (|).

Examples:
    let userId: string | number;
        userId = "USR001";  // Valid
        userId = 1001;      // Valid
        userId = true;      // Error


    let status: "pending" | "approved" | "rejected";
        status = "pending";   // Valid
        status = "approved";  // Valid
        status = "rejected";  // Valid
        status = "completed"; // Error


    type UserRole = "admin" | "editor" | "viewer";         // This is Type aliases
    let userRole: UserRole;

*/