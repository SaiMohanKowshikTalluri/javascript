let employee={
    firstName:"John",
    lastName:"Doe",
}
// let printFullName=function (){
//         console.log(this.firstName+" "+this.lastName);
// }
let printFullName=function (age,salary){
    console.log(this.firstName+" "+this.lastName,age,salary);
}
let employee1={
    firstName:"Deepa",
    lastName:"Reddy"
}
// printFullName.call(employee);
// printFullName.call(employee1);

printFullName.call(employee,10,12000);//values directly pass
printFullName.apply(employee,[23,20000]);//we can pass the values as array
let res=printFullName.bind(employee,23,40000);//it returns function.we can call any time
res();
res();