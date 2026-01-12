let pr1=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("pr1 promise is successful");
    },2000)
})
let pr2=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("pr2 promise is successful");
    },4000)
})

async function getResult(){
    // pr.then(res=>console.log(res));
    let res1=await pr1;
    console.log(res1);
    console.log("******************");
    let res2=await pr2;
    console.log(res2);
    console.log("******************");
}
getResult();