/*
Type Narrowing is the process of reducing a variable's possible types within a particular block of code.
It allows TypeScript to determine the specific type of a variable before you perform operations on it.

Let's use something we already learned: Union Types.
    let userId: string | number;
    userId = "USR001";

Our variable userId can be either a string or a number.
Now imagine we want to convert it to uppercase:
    console.log(userId.toUpperCase());

TypeScript raises an error. Because toUpperCase() is a string method, but TypeScript knows that userId could also be a number.


=================== Narrowing using typeof ===================
The typeof operator allows us to check the actual type of a variable.

    let userId: string | number;

    userId = "USR001";

    if (typeof userId === "string") {
        console.log(userId.toUpperCase());
    } else {
        console.log(userId.toFixed(2));
    }


------------- Example 2 ------------

    function processValue(value: string | number | boolean) {

        if (typeof value === "string") {
            console.log("String:", value.toUpperCase());

        } else if (typeof value === "number") {
            console.log("Number:", value.toFixed(2));

        } else {
            console.log("Boolean:", value ? "Yes" : "No");
        }
    }

    processValue("hello");
    processValue(250.567);
    processValue(true);


=================== Narrowing using instanceof ===================
instanceof is useful when working with classes and objects.

    class Admin {
        manageUsers() {
            console.log("Managing users");
        }
    }

    class Employee {
        performTasks() {
            console.log("Performing tasks");
        }
    }


    function performAction(user: Admin | Employee) {

        if (user instanceof Admin) {
            user.manageUsers();

        } else {
            user.performTasks();
        }
    }



=================== Narrowing using in ===================
    type Admin = {
        name: string;
        permissions: string[];
    };

    type Customer = {
        name: string;
        purchaseHistory: string[];
    };


    function getDetails(user: Admin | Customer) {

        if ("permissions" in user) {
            console.log(user.permissions);

        } else {
            console.log(user.purchaseHistory);
        }

    }


*/