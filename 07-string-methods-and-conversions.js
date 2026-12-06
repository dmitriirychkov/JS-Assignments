// includes, startsWith, endsWith, toUpperCase,
// toLowerCase, parseInt, Number, String, toString, join

const x = ["s", "a", "b"];
const y = x.join("."); // from array - to string
console.log(y); // s.a.b.

const a = "Hello my name is Dmitrii";
if(a.includes(Dmitrii)){
    console.log("OK");
}else{
    console.log("NOT OK");
}

if(a.endsWith("dmitrii")){
    console.log("OK");
}else{
    console.log("NOT OK");
}

if(a.startsWith("Hello")){
    console.log("OK");
}else{
    console.log("NOT OK");
}

const myName = "Ivan";
const myName2 = myName.toUpperCase(); // IVAN
console.log(myName2);
const myName3 = myName.toLowerCase(); // ivan
console.log(myName3);

let myNumber = "5";
console.log(typeof num);
num = parseInt(num); // convert to number
console.log(typeof num);

var myNumber = "14c";
myNumber = parseInt(myNumber);
console.log(myNumber);

let num2 = "5" //string
num2 = Number(num2); // convert to Number
console.log(typeof num2); // number

let abc = 5;
console.log(typeof abc);
abc = abc.toString(); // convert from number to string
console.log(typeof abc);

let abc2 = 5; // number
abc2 = String(abc2); // "5"
console.log(typeof abc2); // staring