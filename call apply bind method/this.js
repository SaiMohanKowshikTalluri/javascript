"use strict"
console.log(this);//window object
function x(){
    console.log(this);//undefined
}
x();

let obj={
    x:10,
    y:20,
    access:function (){
        console.log(this);
    }
}
console.log(obj);
obj.access();