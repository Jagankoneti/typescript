// An enum is a way to define a set of named constant values.
// In TypeScript, it helps when you have fixed options like roles, status, days, etc.
// Why use enum
// Makes code readable
// Avoids hardcoded values
// Good for fixed choices
// Reduces mistakes
var Direction;
(function (Direction) {
    Direction[Direction["up"] = 0] = "up";
    Direction[Direction["down"] = 1] = "down";
    Direction[Direction["left"] = 2] = "left";
    Direction[Direction["right"] = 3] = "right";
})(Direction || (Direction = {}));
console.log(Direction.up); //0
console.log(Direction.left); //2
var Role;
(function (Role) {
    Role["Admin"] = "Admin";
    Role["User"] = "User";
    Role["Guest"] = "Guest";
})(Role || (Role = {}));
function checkAccess(role) {
    if (role == Role.Admin) {
        console.log("Full access");
    }
    else {
        console.log("Limited access");
    }
}
checkAccess(Role.Guest);
