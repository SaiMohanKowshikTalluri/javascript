let obj={
    ename:"pavani",
    eage:23,
    esalary:15000,
    edob:"11-12-2001",
    eskills:["js","java","sql"],
    eEdu:{
        ssc:9.5,
        inter:9.4,
        masters:{
            interviews:9,
            college:"Malla Reddy"
        }
    }
};
console.log(obj.ename,obj.esalary);
// let {ename,esalary}=obj;
// console.log(ename,esalary);//pavani 15000
let {ename,esalary,eskills:[,,skill],eEdu:{inter,masters:{interviews,college}}}=obj;
console.log(ename,esalary,skill,inter,interviews,college);//pavani 15000 sql 9.4 9 Malla Reddy

let arr=[{name:"mala",age:"24"},{name:"deppa",age:"30"}];
let [,{name}]=arr;
console.log(name);//deppa
let [{name:x},{name:y}]=arr;
console.log(x,y);//mala deppa