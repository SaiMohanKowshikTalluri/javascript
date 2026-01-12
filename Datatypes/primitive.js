var num=10;
console.log(typeof num);//number
console.log(typeof 2);//number
console.log("Hi i'm a doctor");
console.log(typeof '',typeof "",typeof ``);//string string string
console.log('Hi i\'m a doctor');
//back tick is used '
//when we want to use both double and single code
//when we want to print the string in multiple lines
//string interpolation 
console.log(`Hi i'm a "student"`);
var str=`my hobbies are
1.reading
2.scolding
3.sleeping`;//template string
console.log(str);
var a=10;
var b=20;
console.log("The addition of "+a+" and "+b+" is "+(a+b));
console.log("The addition of",a,"and",b,"is",a+b);
console.log(`The addition of ${a} and ${b} is ${a+b}`);//string interpolation
console.log(typeof true,typeof false);//boolean boolean
var x;
console.log(x);//undefined
var obj=null;
var obj1={};
//{} same as null keyword
console.log(obj);//null
console.log(typeof obj);//object
console.log(28366432748764563873857576n);//bigInt4
var fname="deepa";
var lname="deepa";
console.log(fname==lname);//it compares values
/*var fname=Symbol("deepa");
var lname=Symbol("deepa");
console.log(fname==lname);*///it compares reference
