
// NB: Literal Types, Type Aliases, Intersections and Union Types are related concepts in TypeScript. They can be used together to create more expressive and type-safe code. CHECK (literal types.ts, Type aliases.ts, Union types.ts)

/* Literal Types allow you to specify the exact value of a variable. 
A literal type restricts a variable to a specific value rather than allowing every value of a particular type.

Example: if you want a variable to only accept the string "hello", you can define it as follows:
  let greeting: "hello"; OR let greeting: "hello" = "hello";  // This variable can only be assigned the value "hello".

  greeting = "hello"; // Valid
  greeting = "hi";    // Error: Type '"hi"' is not assignable to type '"hello"'

*/

// Literal types using Union types   
let itemStatus: "pending" | "paid" | "shipped" | "delivered";     
itemStatus = "shipped";       // Valid
itemStatus = "returned";      // Invalid


// ------------------------ Example  ------------------------
function makeRequest(method: "GET") {
    console.log(method);
}

makeRequest("GET");       // Valid
// makeRequest("POST");   // Error: Argument of type '"POST"' is not assignable to parameter of type '"GET"'.


// ------------------------ Example 1 ------------------------
type UserRole = "admin" | "editor" | "viewer";      // This is Type alias
function createUser(name: string, role: UserRole) {
  console.log(`${name} is a ${role}`);
}

createUser("John", "admin");            // Valid
createUser("Ibrahim", "superadmin");    // Invalid because "superadmin" is not a valid UserRole.


// ------------------------ Example 2 ------------------------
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



// ------------------------ Example 3 ------------------------
type IDY = string | number;

type UserRoleY = "admin" | "user";

type UserY = {
  id: IDY;
  name: string;
  role: UserRoleY;
};

const userY: UserY = {
  id: 1,
  name: "Ibrahim",
  role: "admin"
};
