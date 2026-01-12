let arr=[1,2,3,4,5,7];
/* output 1:-[0,1,2,3,4,6]
    output 2:-[1,3,5,7]
*/ 
console.log(arr.map(value=>value-1));//[0, 1, 2, 3, 4, 6]
console.log(arr.filter(value => value%2==1));//[1, 3, 5, 7]

let names=["apple","mango","kiwi"];
console.log(names.map(val=>val.toUpperCase()));//['APPLE', 'MANGO', 'KIWI']

let numString=[10,20,30,40];
console.log(numString.map(val=>val.toString()));//['10', '20', '30', '40']

let letters=['a','b','c'];
console.log(letters.map((val,index)=>val+index));//['a0', 'b1', 'c2']

let duplicates=[10,1,10,4,5,3,4,5,3];
//o/p:[10,1,4,5,3]
console.log(duplicates.filter((val,index,arr)=>arr.indexOf(val)==index));

let phones=["9000802503","8886103301"]
console.log(phones.map(phone=>"*".repeat(6)+phone.slice(-4)));

let companies=["google","amazon","facebook"];
console.log(companies.map(company=>company+".com"));

let titles=["hello world","javascript rocks","map function"];
console.log(titles.map(val=>val.replace(" ","-")));

let trueFalseValues=[true,0,false,1,null,NaN,8,9];
console.log(trueFalseValues.filter(value=>Boolean(value)));
console.log(trueFalseValues.filter(value=>!Boolean(value)));

let employees=[
    {ename:"kowshik",age:21,gender:"M"},
    {ename:"raju",age:22,gender:"M"},
    {ename:"radika",age:28,gender:"F"},
    {ename:"balu",age:18,gender:"M"}
]
console.log(employees.map(val=>val.ename+"-"+val.age));
console.log(employees.filter(val=>val.gender=="M" && val.age<25).map(val=>val.ename));

let ar=["hello","moon","sun","Code","js"];
console.log(ar.filter(value=>value.length%2==0).map(val=>val.split("").reverse().join("")));
