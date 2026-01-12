let brands=["zudio","hm","zara","levis","styleunion","addidas","puma"];
let [brand1,,,,,brand2,brand3]=brands;
console.log(brand1,brand2,brand3);//zudio addidas puma
let [v1,,v2]=brands;
console.log(v1,v2);//zudio zara
let arr=[10,20,30,[40,50,100,[80,90]],60,70];
let [,,a1,[,,a2,[,a3]]]=arr;
console.log(a1,a2,a3);//30 100 90

let date="2025-12-19";
let [year,months,day]=date.split("-");
console.log(year,months,day);//2025 12 19

let [name,email,country]=["Ram","ram@gmail.com","India"];
console.log(name,email,country);//Ram ram@gmail.com India

let month=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
let [mon]=[month[new Date().getMonth()]];
console.log(mon);//Dec

let days=["sun","mon","tue","wed","thu","fri","sat"];
console.log(days[new Date().getDay()]);//fri