//tuple
let tupleType: [string,number,boolean,string]= ['jagan',26,true,'fine'];

//enum
enum Doorstats{
    open,
    closed,
    ajar
}
function log(val:any){
    console.log(val);
}
// log(Doorstats.open)
// log(Doorstats[0]);

function joke() : string{
    return 'its a joke function';
}
log(joke());

// we use void when it doesnt return any 
function test() : void{
    console.log('hi');
}

// Advanced types

// Union types (|)
let unionType: string | number;
unionType= 'john';
unionType= 1;

// Type Gaurds
function addUnion(arg1: string | number,arg2: string | number): string | number{
    if(typeof arg1 ==='string'){
        return arg1 + arg2;
    }
    if(typeof arg1 ==='number' && typeof arg2 ==='number'){
        return arg1 + arg2;
    }
    return arg1.toString() + arg2.toString();
}

// type Aliases
type StringOrNumer= string | number;

function addAgrs(arg1: StringOrNumer,arg2: StringOrNumer): StringOrNumer{
    if(typeof arg1 ==='string'){
        return arg1 + arg2;
    }
    if(typeof arg1 ==='number' && typeof arg2 ==='number'){
        return arg1 + arg2;
    }
    return arg1.toString() + arg2.toString();
}

// null and undefined
function testUndef(test: null | number){
    console.log("test parameter"+ test)
}
testUndef(null);
