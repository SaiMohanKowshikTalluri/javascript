//async await both are keywords

// async function demo(){
//     return "hii";
// }
// console.log(demo());
//      or
let demo=async ()=>{
    return "hii";
}
console.log(demo().then(res=>console.log(res)));