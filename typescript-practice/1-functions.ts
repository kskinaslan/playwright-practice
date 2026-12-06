function great(): void {


    console.log("Hello")
}

great();
//	Optional parameter is used
function sayHi(person ?: string) : string {

    return person + ` said hi`
}

console.log(sayHi("Ahmet"))
console.log(sayHi())
// Arrow func
let arrow = (a : string, b : string) : string => {
    return a + b
}
console.log(arrow( "A\t", "B"))

let arrow2 = (): string => {
    return "without parameter";
}
console.log(arrow2());
//implicit return

let arrow3 = (a :string, b: string) : string => ( a + b)
console.log(arrow3("aslan ", "keskin"));

():void => console.log("Void arrow function")
// obj func
let arrowObj = (a : string, b : string) => ({
    name: a,
    age :b
});
console.log(arrowObj("Aslan","31"))
// undefined parameter usage.. as default
let undefinedFuncPar = (a : number = 0, b : number = 1) => (a + b);
console.log(undefinedFuncPar(6))
// Code is committed .. 1

