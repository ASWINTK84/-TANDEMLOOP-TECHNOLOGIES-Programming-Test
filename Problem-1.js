
//  Create a small calculator which performs operations such as Addition, Subtraction, Multiplication and Division using class.
//   Calculator inputs :> ‘a’, ‘b’ and ‘type of operation’
//   Datatype :> ‘a’ = double, ‘b’ = double, ‘type of operation’ = string


class Calculator {

    constructor(a , b , oper){
        this.a= a;
        this.b= b;
        this.oper= oper;
    }


    calculate(){

        switch (this.oper) {
            case "add": return this.a + this.b;
            case "sub": return this.a - this.b;
            case "multi": return this.a * this.b;
            case "divi": return this.a/this.b
            default:
                return "invalid operation"
        }
    }
}




const calculator1 = new Calculator(10.55, 6 , "add")
console.log(calculator1.calculate());

const calculator2 = new Calculator(10, 6 , "divi")
console.log(calculator2.calculate());

const calculator3 = new Calculator(10, 6 , "sub")
console.log(calculator3.calculate());

const calculator4 = new Calculator(10, 6 , "multi")
console.log(calculator4.calculate());