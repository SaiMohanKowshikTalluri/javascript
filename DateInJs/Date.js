console.log(Date);//ƒ Date() { [native code] }
console.log(Date());//Wed Nov 19 2025 09:38:30 GMT+0530 (India Standard Time)
console.log(new Date());//Wed Nov 19 2025 09:38:30 GMT+0530 (India Standard Time)
console.log(typeof Date());//string
console.log(typeof new Date());//object
var date=new Date();
console.log(date.toLocaleString());//11/19/2025, 9:34:11 AM
console.log(date.toLocaleDateString());//11/19/2025
console.log(date.toLocaleTimeString());//9:34:11 AM
//Day is return type is number(0-5) here 0 is sunday
console.log(date.getDay());//3
//Month is return type is number(0-11) here 0 is January
console.log(date.getMonth());//10
console.log(date.getDate());//current date
console.log(date.getFullYear());//current fullyear
console.log(date.getHours());//0-23
console.log(date.getMinutes());//0-59
console.log(date.getSeconds());//0-59

var dateModify=new Date(2004,0,11,13);
console.log(dateModify);//Sun Jan 11 2004 13:00:00 GMT+0530 (India Standard Time)
