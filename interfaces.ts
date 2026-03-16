interface ConplesType{
    id: number;
    name?: string;
}
// ? using ? mark we can set value optional
let complex: ConplesType= {
    id:1
}

//readonly :using readonly we can fix the value,cant change the value later
interface Point{
    readonly a:number;
    b:number
}

let p: Point={a:4, b:5}
// p.a=3;
console.log(p.a);