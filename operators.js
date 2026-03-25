// Arithmetic Operators

let a = 15;
let b = 10;

console.log("Addition:", a + b);          //15+10=25
console.log("Subtraction:", a - b);      //15-10=5
console.log("Multiplication:", a * b);  //15*10=150
console.log("Division:", a / b);       //1.5-quotient
console.log("Modulus:", a % b);       //5-remainder


// Assignment Operators

let x = 10;

x += 5;
console.log("x += :", x);  //x=x+5=15

x -= 3;
console.log("x -= :", x); //x=x-3 =15-3 =12

x *= 2;
console.log("x *= :", x); //x=x*2 =12*2 =24

x /= 2;
console.log("x /= :", x); // x=x/2 =24/2= 12


// Comparison Operators

let p = 10;
let q = "10";

console.log("p == q:", p == q);     //checks only value 10==10 True
console.log("p === q:", p === q);   //checks value with datatype, for q 10 is in string so false 
console.log("p != q:", p != q);     //it says 10 not equal to 10 so false
console.log("p > 5:", p > 5);       //10>5 so true
console.log("p < 20:", p < 20);     //10<20 so true
console.log("p >= 10:", p >= 10);   //10>=10 true
console.log("p <= 9:", p <= 9);     //10<=9 false


// Logical Operators

let z = 5;
let y = 0;
let user = null;
let city = undefined;

console.log("AND:", z > 0 && y > 0);   // false bcz in AND operator both has to be true
console.log("OR:", z > 0 || y > 0);    // true bcz Atleast one has to be true
console.log("NOT:", !(z > 0));         // false here 5>0 it is true but NOT operator reverse the o/p true to false
console.log("Double NOT:", !!z);       // true here z has a value so truthy !truthy=false then !false=true
console.log("Nullish:", city ?? "ongole"); //ongole we get o/p as right value bcz left one is undefined
                                          // means if left one is null/undefined automatically right one will get o/p