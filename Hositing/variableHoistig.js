console.log("start");
var a=10;
console.log(a);//hoisted undefined
let b;
b=20;
console.log(b);//hoisted but temporal dead zone(TDZ) Reference error
const c=30;
console.log(c);//hoisted but TDZ Reference error

