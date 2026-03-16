//Classes
var SimpleClass = /** @class */ (function () {
    function SimpleClass() {
    }
    SimpleClass.prototype.print = function () {
        console.log('this prints id: ' + this.id);
    };
    SimpleClass.prototype.setId = function (a) {
        this.id = a;
    };
    SimpleClass.prototype.getId = function () {
        console.log(this.id);
    };
    return SimpleClass;
}());
var simple = new SimpleClass();
var Dog = /** @class */ (function () {
    function Dog() {
        this.name = "Tommy";
    }
    Dog.prototype.sound = function () {
        console.log("Bark");
    };
    return Dog;
}());
// constructor 
var ConstructorClass = /** @class */ (function () {
    function ConstructorClass(_id, _name) {
        this.id = _id;
        this.name = _name;
    }
    return ConstructorClass;
}());
var Constructor = new ConstructorClass(1, 'jagan');
// console.log(Constructor.name)
//classes are public by default those we can update values
//if we declare private we can't update those
//readonly creates a variable with constract so we can't update its value 
var ClassPubPriProperty = /** @class */ (function () {
    function ClassPubPriProperty() {
    }
    ClassPubPriProperty.prototype.fun = function (a) {
        // this,name=a;
    };
    return ClassPubPriProperty;
}());
var publickAccess = new ClassPubPriProperty();
publickAccess.id = 10;
// console.log(publickAccess)
//if we declare private in constructor we can access that variable with in the class only
var AutoProperty = /** @class */ (function () {
    function AutoProperty(id, name) {
        this.id = id;
        this.name = name;
    }
    return AutoProperty;
}());
var auto = new AutoProperty(1, 'jagan');
// console.log(auto.id)
// console.log(auto.name) // we cant access this name propery
//Using get and set we can update and set private values
var ClassPriProperty = /** @class */ (function () {
    function ClassPriProperty() {
    }
    Object.defineProperty(ClassPriProperty.prototype, "name", {
        get: function () {
            return this._name;
        },
        set: function (value) {
            this._name = value;
        },
        enumerable: false,
        configurable: true
    });
    ClassPriProperty.printHobby = function () {
        console.log(this._hobby);
    };
    ClassPriProperty._hobby = 'this is hobby';
    return ClassPriProperty;
}());
var priProperty = new ClassPriProperty();
priProperty.name = 'john';
console.log(priProperty.name);
ClassPriProperty.printHobby();
