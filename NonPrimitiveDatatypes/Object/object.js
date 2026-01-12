let student=
{
    studentName:"kowhik",
    studentNo:"218A1A05C8",
    studentPhoneNo:9000802503,
    studentEmailId:"kowshik@gmail.com",
    studentEducation:{
        ssc:9.5,
        inter:9.4,
        eng:7.6
    }
}
//console.log(student);
let employee={
    empName:"Kowshik",
    empDOB:"11-01-2004",
    empPhoneNo:9000802503,
    empId:"TCS14512",
    empEmailId:"kowshik@gmail.com",
    empJoinyear:2021,
    empSalary:20000,
    empSkills:["c","Python","Java","HTML5","CSS3","OracleSQL"],
    empAddress:{
        street:"brand factory road",
        area:"kphb",
        city:"Hyderbad",
        state:"TG",
        pincode:500085
    },
    empPunchTime:()=>{
        console.log("09:03:2025");
    }
}

let employees=[{
    empName:"Kowshik",
    empDOB:"11-01-2004",
    empPhoneNo:9000802503,
    empId:"TCS14512",
    empEmailId:"kowshik@gmail.com",
    empJoinyear:2021,
    empSalary:20000,
    empSkills:["c","Python","Java","HTML5","CSS3","OracleSQL"],
    empAddress:{
        street:"brand factory road",
        area:"kphb",
        city:"Hyderbad",
        state:"TG",
        pincode:500085
    },
    empPunchTime:()=>{
        console.log("09:03:2025");
    }
},
// ()=>{
//         console.log("09:03:2025");
// },
{
    empName:"Sudheer",
    empDOB:"23-10-2003",
    empPhoneNo:9000802503,
    empId:"TCS14512",
    empEmailId:"kowshik@gmail.com",
    empJoinyear:2021,
    empSalary:20000,
    empSkills:["c","Python","Java","HTML5","CSS3","OracleSQL"],
    empAddress:{
        street:"brand factory road",
        area:"kphb",
        city:"Hyderbad",
        state:"TG",
        pincode:500085
    }
},
{
    empName:"Aravind",
    empDOB:"26-05-2003",
    empPhoneNo:9000802503,
    empId:"TCS14512",
    empEmailId:"kowshik@gmail.com",
    empJoinyear:2021,
    empSalary:20000,
    empSkills:["c","Python","Java","HTML5","CSS3","OracleSQL"],
    empAddress:{
        street:"brand factory road",
        area:"kphb",
        city:"Hyderbad",
        state:"TG",
        pincode:500085
    }
},
{
    empName:"Venkatesh",
    empDOB:"19-04-2002",
    empPhoneNo:9000802503,
    empId:"TCS14512",
    empEmailId:"kowshik@gmail.com",
    empJoinyear:2021,
    empSalary:20000,
    empSkills:["c","Python","Java","HTML5","CSS3","OracleSQL"],
    empAddress:{
        street:"brand factory road",
        area:"kphb",
        city:"Hyderbad",
        state:"TG",
        pincode:500085
    }
}]
//console.log(employees);
// for(let i=0;i<=employees.length-1;i++){
//     console.log(employees[i].empName);
//     console.log(employees[i].empAddress.pincode);
//     console.log(employees[i].empSkills[1]);
// }
//employee.empPunchTime();
//employees[0].empPunchTime();
//employees[1]()
for(let i of employees){
    console.log(i.empName);
}
// for(let i in employees){
//     console.log(i);
// }
// for(let i in employee){
//     console.log(i);
// }
