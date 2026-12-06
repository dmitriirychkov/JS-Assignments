// array - blue(0), green(1), white(2)
// object - key-value

// name: "Dmitrii"
// age: 38

const o = {
    firstName: "Dmitrii",
    age: 38
}

console.log(o);
console.log(o.firstName);
console.log(o.age);

const o2 = [
    {
        name: "Irina",
        age: 36
    },
    {
        name: "Alena",
        age: 32
    },
    {
        name: "Oleg",
        age: 38
    }
]

console.log(o2[0].name);

for(let i=0; i<o2.length; i++){
    console.log(o2[i].name + " " + o2[i].age); // 0, 1, 2
}