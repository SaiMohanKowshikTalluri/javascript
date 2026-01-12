/*NOTE:- 1.all primitives compares with values.
         2.all non-primitives compares with references.
*/

let a=10;
let b=10;
console.log(a==b);//true

let str1="Hello";
let str2="Hello";
console.log(str1==str2);//true

let bool1=true;
let bool2=true;
console.log(bool1==bool2);//true

let arr1=[];
let arr2=[];
console.log(arr1==arr2);//false

console.log(([]+[]).length);//0

//let JSON={"x":10,"y":20,"z":30};//❌ it is not a json object we cannot create json object
let obj={
x:10,
y:20,
z:30
}
console.log(JSON.stringify(obj));//js object into json object
console.log(JSON.parse(JSON.stringify(obj)));//json object into js object

//shallow copy vs deep copy
let datas={
    name:"radhika",
    age:28,
    salary:25000,
    education:{
        ssc:9.7,
        inter:6.5,
        btech:6
    }
}
//let copy={...datas};//shallow copy
let copy=JSON.parse(JSON.stringify(datas));//deep copy
datas.salary=30000;
datas.education.btech=6.5;
console.log("Original object",datas);
console.log("Copied object",copy);

let data=[10,20,30,40,50,60];

let copies=[...data];
data[1]=70;
console.log("Original array",data);
console.log("Copied array",copies);

let rules={
    name:"radhika",
    age:undefined,
    details:function (){

    },
    // execption:Infinity,
    // specialNumber:NaN,
}
console.log(JSON.stringify(rules));