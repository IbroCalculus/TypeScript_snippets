
// NB: Literal Types, Type Aliases, Intersections and Union Types are related concepts in TypeScript. They can be used together to create more expressive and type-safe code. CHECK (literal types.ts, Type aliases.ts, Union types.ts)

/*
A type alias allows you to give a name to a type.
Instead of repeatedly writing the same type definition, you define it once and reuse it.
You create a type alias using the type keyword. 


type MyType = string | number | boolean;    ( A string, number, or boolean can be assigned to MyType )

let value: MyType = "Hello";    // Instead of: let value: string | number | boolean = "Hello";
value = 10;
value = true;
value = "World";  // Error: Type '"World"' is not assignable to type 'MyType'. This ensures that only the allowed types are assigned to the variable.
*/

type ID = string | number;
let userId1: ID = "user123";
userId1 = 456; // Valid because ID is a union of string and number

// ======= Using Type Aliases with Objects ============
type UserType = {
    id: number;
    username: string;
    email: string;
  };
  
  const user1: UserType = { id: 1, username: "alice" };
  console.log(user1.username); // Output: "alice"

// -----------------------------------------

type UserX = {
  readonly id: number;     // Read-only property. Cannot be modified after initialization.
  name: string;
  email: string;
  profilePhoto?: string;  // Optional property
};


const userx: UserX = {
  id: 1,
  name: "Ibrahim",
  email: "ibrahim@example.com"
};

userx.id = 2;               // Error: Cannot assign to 'id' because it is a read-only property.
userx.name = "John";        

console.log(userx);


//   ==========  Union Types with Type Aliases ============
// Type aliases are especially useful for defining union types (types that can be one of several possibilities).

type Status = "loading" | "success" | "error";

function fetchData(status: Status): void {
  console.log(`Data fetch status: ${status}`);
}

fetchData("loading");   // Valid
fetchData("success");   // Valid
fetchData("unknown");   // Error: "unknown" is not assignable to type 'Status'
