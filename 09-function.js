// functions

function ab(){
    const a = 5;
    const b = 6;
    // console.log(a+b);
    return a + b;
}
const value = ab(); //value =a+b
console.log(value);

function ab2(a,b){
    const sum = a+b;
    console.log(sum);
}

ab2("Я скучаю по тебе ","Ирина");

function square(a){
    const finalValue = a*a;
    console.log(finalValue);
}

square(5);

//NaN, undefined

const arr = [1,4,3];
console.log(arr[3]); // 3 - no