//Classes

class SimpleClass{
    id:number;
    print():void{
        console.log('this prints id: '+this.id)
    }
    setId(a:number){
        this.id=a;
    }
    getId(){
        console.log(this.id);
    }
}
let simple= new SimpleClass();
// simple.id=2;
// simple.print();
// simple.setId(3);
// simple.print();
// simple.getId();

//implements : using implements we use interfaces
interface Animal {
    name: string;
    sound(): void;
}

class Dog implements Animal {
    name = "Tommy";

    sound(){
        console.log("Bark");
    }
}
// constructor 
class ConstructorClass{
    id:number;
    name:string;

    constructor(_id:number,_name:string){
        this.id=_id;
        this.name=_name;
    }
}
let Constructor =new ConstructorClass(1,'jagan');

// console.log(Constructor.name)

//classes are public by default those we can update values
//if we declare private we can't update those
//readonly creates a variable with constract so we can't update its value 
class ClassPubPriProperty{
    public id:number; // if we declare private here then we cant update id
    readonly name:string; // if we declare readonly here then we can't change name value
    fun(a):void{
        // this,name=a;
    }
}
let publickAccess= new ClassPubPriProperty();
publickAccess.id=10;

// console.log(publickAccess)

//if we declare private in constructor we can access that variable with in the class only
class AutoProperty{
    constructor(public id:number,private name:string){
        
    }
}

let auto =new AutoProperty(1, 'jagan')
// console.log(auto.id)
// console.log(auto.name) // we cant access this name propery

//Using get and set we can update and set private values

class ClassPriProperty{
    private _id: number;
    private _name: string;
    static _hobby: string = 'this is hobby';

    get name():string{
        return this._name;
    }
    set name(value:string){
        this._name=value;
    }

    static printHobby():void{
        console.log(this._hobby);
    }

}

let priProperty = new ClassPriProperty()
priProperty.name='john';
console.log(priProperty.name)
ClassPriProperty.printHobby();

//Inheritence
//Interface Inheritence
class BaseClassWithConstructor{
    private id:number;
    constructor(_id:number){
        this.id=_id;
    }
}
class DerivedClassWithConstructor extends BaseClassWithConstructor{
    private name:string;
    constructor(_id:number,_name:string){
        super(_id);
        this.name=_name;
    }
}

//Protected class Members
// protected members in a class can be accessed inside the class and by subclasses, but not from outside the class.
class Parent {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    protected display() {
        console.log("Name:", this.name);
    }
}

class Child extends Parent {

    showName() {
        // accessible because it is protected
        console.log("Child accessing:", this.name);
        this.display();
    }
}

let child = new Child("John");
child.showName();   // Works

// child.name;      ❌ Error - cannot access protected outside class
// child.display(); //❌ Error

// Abstract class
// an abstract class is a class that cannot be instantiated directly. It is used as a base class for other classes.
abstract class Employee {
    constructor(public name: string) {}

    abstract getSalary(): number;

    displayName() {
        console.log("Employee:", this.name);
    }
}

class Manager extends Employee {
    getSalary(): number {
        return 50000;
    }
}

let m = new Manager("John");
m.displayName();
console.log(m.getSalary());