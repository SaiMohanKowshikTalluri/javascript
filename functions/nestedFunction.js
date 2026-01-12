// function demo(){
//     console.log("demo called");
//     function fun(){
//         console.log("fun called");
//         function sub(){
//             console.log("sub called");
//         }
//         sub();
//     }
//     fun();
// }
// demo();

let demo=()=>{
    console.log("demo called");
    let fun=()=>{
        console.log("fun called");
        let sub=()=>{
            console.log("sub called");
        }
        sub();
    }
    fun();
}
demo();

console.log("Start");
function f1(){
    console.log("f1");
}
console.log("GEC");
function f2(){
    console.log("f2");
    f1();
    console.log("F2");
}
f2();
console.log("GEC");
console.log("End");

function parent(){
    var a=10;
    function child(){
        console.log(a);
    }
    child();
}
parent();

var a=100;
function outer(){
    function inner(){
        let a=90;
        function sub1(){
            console.log(a);
        }
        sub1();
    }
    inner();
    console.log(a);
}
outer();