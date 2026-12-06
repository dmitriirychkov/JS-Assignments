const x = 5;

if(x == 5){
    console.log("OK");
}else{
    console.log("NOT OK");
}

if(x == 8){
    console.log("OK");
}else if(x == 6){
    console.log("OK 2");
}else{
    console.log("ERROR");
}

// || - or
// && - and

const a = 5;
const b = 6;
if(a == 6 || b == 5){
    console.log("OK");
}else{
    console.log("NOT OK");
}

if(a == 5 && b == 5){
    console.log("OK");
}else{
    console.log("NOT OK");
}
