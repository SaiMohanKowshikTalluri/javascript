var x=10;
let y=20;
const z=30;
function scope(sum1,sum2){
    console.log(x,y,z);//10 20 30
    console.log(sum1);//80
    console.log(sum2);//90
    
}
scope(80,90);
console.log(sum1); //Uncaught ReferenceError: sum1 is not defined
console.log(sum2);// below lines of code will not be executed

scope();
console.log(x,y,z);