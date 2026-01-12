console.log(Number(true));//1
console.log(Number(false));//0
console.log(Number("77"));//77
console.log(Number("hello"));//NaN
console.log(Number(null));//0
console.log(Number(""));//0
console.log(Number("       "));//0  uses trim method by default
console.log(Number(undefined));//NaN
console.log(Number(NaN));//NaN
console.log(Number(0));//0

console.log(typeof String(6));//"6"
var num=98765432;
console.log(typeof num.toString());
console.log(num.toString().length);//8
console.log(String(null));//null
console.log(String(undefined));//undefined
console.log(String(NaN));//NaN\

//alert(Number(prompt())+Number(prompt()));

console.log(Boolean(true));//true
console.log(Boolean(1));//true
console.log(Boolean(NaN));//false
console.log(Boolean("hello"));//true
console.log(Boolean(undefined));//false
console.log(Boolean(null));//false
console.log(Boolean(""));//false
console.log(Boolean(" "));//true