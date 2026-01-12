// rest operator
let arr=[10,20,30,40,50,60,70,80,90,100];
let [,,...rest]=arr;
console.log(rest);

let obj={
    x:10,
    y:20,
    z:30,
    a:true,
    b:false
}
let {x,a,...rest1}=obj;
console.log(rest1);

function totalSummary(...total){
    console.log(total);
    console.log(total.reduce((x,val)=>x+val,0));
}
totalSummary(88,99,67,666,565,332,90,32);

let b1=10,b2=20;
[b2,b1]=[b1,b2];
console.log(b1,b2);

let student=["Asha","Priya","Ravi","Kiran","Manu"];
let [leader,...others]=student;
console.log(leader);
console.log(others);

let user={
    name:"Kowshik",
    age:21,
    email:"kowshik@gmail.com",
    password:"abcd1234"
};
let {password,...public}=user;
console.log(public);

let day=new Date().getDay();
let month=new Date().getMonth();
let days=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
console.log(days[day]);
let months=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
console.log(months[month]);

//spread opreator
//combining
let arr1=[10,20];
let arr2=[30,40];
let arr3=[...arr1,...arr2];
console.log(arr3);
//copying
let copy=[...arr3];
console.log(copy);

let obj1={
    name:"kowshik",
    mail:"kowshik@123",
    age:20
};
let obj2={
    age:21,
    year:2004
};
let obj3={...obj1,...obj2};
console.log(obj3);
let obj4={...obj3};
console.log(obj4);

let bucket1=["apple","banana"];
let bucket2=["grapes","mango"];
let mixedBucket=[...bucket1,...bucket2];
console.log(mixedBucket);

let file1=["page1","page2"];
let fileCopy=[...file1];
console.log(fileCopy);

let oldStudents=["Asha","Ravi"];
let newStudents=["Manu","Kiran"];
let allStudents=[...oldStudents,...newStudents];
console.log(allStudents);

let profile={name:"radika",city:"Bangalore"};
let updateProfile={...profile,profession:"Developer"};
console.log(updateProfile);