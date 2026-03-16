// An enum is a way to define a set of named constant values.
// In TypeScript, it helps when you have fixed options like roles, status, days, etc.

// Why use enum
// Makes code readable
// Avoids hardcoded values
// Good for fixed choices
// Reduces mistakes

enum Direction{
    up,
    down,
    left,
    right
}
console.log(Direction.up) //0
console.log(Direction.left) //2

enum Role{
    Admin= 'Admin',
    User = 'User',
    Guest = 'Guest'
}

function checkAccess(role:Role){
    if(role==Role.Admin){
        console.log("Full access");
    }else{
        console.log("Limited access");
    }
}
checkAccess(Role.Guest);

