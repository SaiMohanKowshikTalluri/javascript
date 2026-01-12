var x=function (){
    console.log("anonymous function called");
}
x();

(function f(){
    console.log("Self-Invoking function called");
})();//it will execute only ones

var x=(function (){
    console.log("Immediate Invoking function(IIF) called");
})();//it will execute only ones

//Arrow function introduced in ES6
    /* function ✖️ => ✅
       function expression */
//var/let/const varName=function(){}
//var/let/const varName=()=>one stmt
//(or)

//var/let/const varName=() =>{stmts}

var demo=() => {
    console.log("arrow function statement 1");
    console.log("arrow function statement 2");
}
demo();

var d=() => console.log("arrow function");
d();

var s=(num) =>{
    return num*num;
}
console.log(s(2));//explict

var square= num => num*num;
console.log(square(4));//implicit

function a(para){
    console.log("a called");
    para();
}
a(function (){
    console.log("b called");
});