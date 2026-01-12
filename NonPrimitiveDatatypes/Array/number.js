let homo=[1,4,5,6,NaN,Infinity,4.5,-99,6.888];
let homo1=[true,false];
let hetro=[1,"one",null,undefined,true];
console.log(homo[3]);//6
console.log(homo[homo.length-1]);//6.88
console.log(homo[4]);//NaN
hetro[0]=9.99;
hetro[5]=null;
console.log(hetro);//(6) [9.99, 'one', null, undefined, true, null]
delete hetro[2];
console.log(hetro);//(6) [9.99, 'one', empty, undefined, true, null]
let mustKnow=[1,2];
mustKnow[9]="hello";
mustKnow[4]='Hii';
console.log(mustKnow);//[ 1, 2, <2 empty items>, 'Hii', <4 empty items>, 'hello']
let nestedArray=[1,2,[4,[5,6]],9];
console.log(nestedArray[1]);//2
console.log(nestedArray[2][0]);//4
console.log(nestedArray[2][1][1]);//64
let  a=[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]];
console.log(a.length);//1