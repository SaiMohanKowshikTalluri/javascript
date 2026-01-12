// let pr=new Promise((resolve,reject)=>{
//     resolve();
// })

// ---------------- Promise Static Methods---------------------
// Promise.resolve();
// Promise.reject();
// Promise.all();//important
// Promise.allSettled();
// Promise.race();
// Promise.any();

// console.log(Promise.resolve("Promise Fulfilled"));
// Promise.resolve("Promise Fulfilled").then(res=>console.log(res));

// console.log(Promise.reject("Promise Rejected"));
// Promise.resolve("Promise Rejected").catch(res=>console.log(res));

// let p1=Promise.resolve("Promise 1");
// let p2=Promise.resolve("Promise 2");
// let p3=Promise.resolve("Promise 3");
// let p4=Promise.resolve("Promise 4");
// let p5=Promise.resolve("Promise 5");
// // console.log(Promise.all([p1,p2,p3,p4,p5]));
//.Promise.all([p1,p2,p3,p4,p5]).then(allRes=>console.log(allRes)).catch(err=>console.log(err));
// Promise.all([p1,p2,p3,p4,p5]).then(allRes=>allRes.map(res=>console.log(res))).catch(err=>console.log(err));

//["promise 1","promise 2","promise 3","promise 4","promise 5"]
//Promise.all()//it executes only when all promises are fullfilled 
// if any one promise is rejected all fullfilled promises will be rejected

//case-2:******* any one promise is failed ***********
// let p2=Promise.resolve("Promise 2");
// let p3=Promise.reject("Promise 3");
// let p5=Promise.resolve("Promise 5");
// // console.log(Promise.all([p1,p2,p3,p4,p5]));
//Promise.all([p1,p2,p3,p4,p5]).then(allRes=>console.log(allRes)).catch(err=>console.log(err));
// Promise.all([p1,p2,p3,p4,p5]).then(allRes=>allRes.map(res=>console.log(res))).catch(err=>console.log(err));

// let p1=Promise.resolve("Promise 1");
// let p2=Promise.resolve("Promise 2");
// let p3=Promise.reject("Rejected");
// let p4=Promise.resolve("Promise 4");
// let p5=Promise.reject("Promise 5 got Rejected");
// console.log(Promise.allSettled([p1,p2,p3,p4,p5]));//Array[5]

// 0
// : 
// {status: 'fulfilled', value: 'Promise 1'}
// 1
// : 
// {status: 'fulfilled', value: 'Promise 2'}
// 2
// : 
// {status: 'rejected', reason: 'Rejected'}
// 3
// : 
// {status: 'fulfilled', value: 'Promise 4'}
// 4
// : 
// {status: 'rejected', reason: 'Promise 5 got Rejected'}
// length
// : 
// 5

//Note: if any one promise is failed it will still give a fullfilled promise.
//Hence promise states will never be reject catch() is not required

// Promise.allSettled([p1,p2,p3,p4,p5]).then(res=>[
//     res.forEach(data=>{
//         if(data.status==="fulfilled")
//             console.log(data.value);
//         else
//             console.log(data.reason);
//     })
// ])

// let products=fetch("https://fakeStoreapi.com/products");
// let users=fetch("https://fakeStoreapi.com/users");
// let cart=fetch("https://fakeStoreapi.com/carts");
// let allSettledResult=Promise.allSettled([products,users,cart]);
// allSettledResult.then(res=>{
//     //console.log(res);
//     res.forEach((data,index)=>{
//         console.log(data);
//         if(data.status==="fulfilled"){
//             data.value.json().then(value=>{
//                 console.log(`API ${index+1} response`,value);
//             })
//         }
//         else
//             console.log(data.response);
//     })
// })

let p1=new Promise(resolve=>{
    setTimeout(()=>{resolve("Promise 1")},1000);
})
let p2=new Promise(resolve=>{
    setTimeout(()=>{resolve("Promise 2")},5000);
})
let p3=new Promise((_,reject)=>{
    setTimeout(()=>{reject("Rejceted")},1000);
})
console.log(Promise.race([p1,p2,p3]));
console.log(Promise.any([p1,p2,p3]));