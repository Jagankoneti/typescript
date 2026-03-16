//Generics
//Def: Generics are a way to write reusable code that works with different data types while keeping type safety.

function identity<T>(arg: T):T{
    return arg;
}

console.log(identity<string>('string'));
console.log(identity<number>(1));

// Generic Interface
interface GenericInterface<T>{
    val: T;
}
let Box:GenericInterface<string> = {val: 'string'}
let Box2:GenericInterface<number> = {val:1}

//Classes
class GenericClass<T>{
    val: T;
    add: (x:T,y:T)=>T;
}