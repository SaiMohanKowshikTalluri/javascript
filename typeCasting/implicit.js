// // type coercion
// // 1.implicit typeCasting (Js Engine)
// /* + operator 1.addition lefthandside and rightandside number.
//               2.concatation lhs and rhs is strinng */
        
// console.log(2+3);// 5
// console.log(2+3);// 23
// console.log(true+3);// 4
// console.log(true+false);//1
// console.log(2+true);// 2true
// console.log(2+true); //2true
// console.log(3+4+7);//77

// // Except + all other operators
// // String  into number(implicit)

// console.log(2<9);// true
// console.log(3%9); // 3
// console.log(1+true);// 1true
// console.log(1+true);// 1true
// console.log(2-true);
// console.log(true%2);// NaN
// /* two NaN will never be same 
// but undefined can be same*/

// console.log(1+NaN); //NaN
// console.log(NaN == NaN); //false
// console.log(undefined * undefined); //undefined
// console.log(undefined == undefined); //true
// console.log(undefined-2); //undefined

// //Not operator and false boolean values unless these
// //  //remaining all keywords and data are true values.

// console.log(!false);
// console.log(!null);
// console.log(!"");
// console.log(!undefined);
// console.log(!NaN);
// console.log(!0);

//AND operator && lhs and rhs
/* if lhs = false -> lhs
      lhs = true -> rhs */
// console.log(0 && false);//0
// console.log(1 && ""); //""
// console.log(9 && 8);//8
// console.log("" && undefined);//""
// console.log(1 && undefined);//undefined
// console.log(NaN && 7);//NaN
// console.log(2 && 0 && 2 && null);//0

// OR operator || lhs and rhs
/* if lhs = true -> lhs
      lhs = false -> rhs */

console.log(1||false); //1
console.log(NaN || 1); //1
console.log("" || 12); //12 
console.log(undefined || true); //true
console.log(true || 11 || false); //true
console.log(false || 0 || 9 || undefined); //9