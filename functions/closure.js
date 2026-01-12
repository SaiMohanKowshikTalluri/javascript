console.log("start");
// function outer(){
//     let a=10;
//     function inner(){
//         console.log(a);
//     }
//    inner();
// }
// outer();

function outer(){
    let a=10;
    return function inner(){
        console.log(a);
    }
}
outer()();

function outer(){
    let count=0;
    return function inner(){
        count++;
        console.log(count);
    }
    
}
let res=outer();
res();//1
res();//2
res();//3
/*Note: outer() return inner
        count will be destroyed
        but still inner remembers count because of closure
        inner forms a closure with count
*/ 

// function demo(){
//     console.log("Hi");
// }
// console.log(demo);
// console.log(demo());