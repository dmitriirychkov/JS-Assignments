// for, for of, while, do while, foreach (declarative)

for(let i=0; i<=10; i+=2){
    console.log(i);
}

for(let i=0; i<=10; i++){
    console.log("Я триллионер, но рублёвый");
}

const arr = ["red", "blue", "green", "yellow", "orange"];
console.log(arr);

for(let i=0; i<arr.length; i++){
    // console.log(arr[i]); //1 - arr[0], 2 -arr[1], 3 - arr[2]...
}

for(let a of arr){
    console.log(a);
}

const numbers = [2,4,6];

let sum = 0;
for(let i=0; i<numbers.length; i++){
    // sum = sum + numbers[i];
    // 0 = 0 + 2
    // 2 = 2 + 4
    // 6 = 6 + 6
    // sum = 12
    sum += numbers[i];
}

console.log(sum);

let j = 0;
let sum2 = 0;
while (j<numbers.length){
 sum2 += numbers[j];
 j++;
}
console.log(sum2);

let k = 0;
let sum3 = 0;
do {
    sum3 += numbers[k];
    k++;
}while(k<numbers.length);
console.log(sum3);