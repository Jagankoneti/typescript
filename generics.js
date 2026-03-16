//Generics
//Def: Generics are a way to write reusable code that works with different data types while keeping type safety.
function identity(arg) {
    return arg;
}
console.log(identity('string'));
console.log(identity(1));
var Box = { val: 'string' };
var Box2 = { val: 1 };
//Classes
var GenericClass = /** @class */ (function () {
    function GenericClass() {
    }
    return GenericClass;
}());
