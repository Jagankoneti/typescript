// function addNumbers(a:number =5,b:number =5):number{
//     return a+b;
// }
function addNumbers(a:number =5,b:number =5):string{
    return (a+b).toString(); //to return the value in string
}
// console.log(addNumbers(1,2));

// ? = Optional parameter 
// optional paramaters must be at last
function addStrings(a:string,c?:string,b?:string):string{
    return a+b; //to return the value in string
}
// console.log(addStrings('john '));

//rest operator
//rest operator always retun array (remaining return array)
function names(first:string,...remaining:string[]): string{
    return first +' '+remaining.join(' ');
}

console.log(names('jagan','vineeth', 'john'));

