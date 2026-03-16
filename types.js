//tuple
let tupleType = ['jagan', 26, true, 'fine'];
//enum
var Doorstats;
(function (Doorstats) {
    Doorstats[Doorstats["open"] = 0] = "open";
    Doorstats[Doorstats["closed"] = 1] = "closed";
    Doorstats[Doorstats["ajar"] = 2] = "ajar";
})(Doorstats || (Doorstats = {}));
function log(val) {
    console.log(val);
}
// log(Doorstats.open)
// log(Doorstats[0]);
function joke() {
    return 'its a joke function';
}
log(joke());
// we use void when it doesnt return any 
function test() {
    console.log('hi');
}
// Advanced types
// Union types (|)
let unionType;
unionType = 'john';
unionType = 1;
// Type Gaurds
function addUnion(arg1, arg2) {
    if (typeof arg1 === 'string') {
        return arg1 + arg2;
    }
    if (typeof arg1 === 'number' && typeof arg2 === 'number') {
        return arg1 + arg2;
    }
    return arg1.toString() + arg2.toString();
}
function addAgrs(arg1, arg2) {
    if (typeof arg1 === 'string') {
        return arg1 + arg2;
    }
    if (typeof arg1 === 'number' && typeof arg2 === 'number') {
        return arg1 + arg2;
    }
    return arg1.toString() + arg2.toString();
}
// null and undefined
function testUndef(test) {
    console.log("test parameter" + test);
}
testUndef(null);
