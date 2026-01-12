// let pr=new Promise((reslove,reject)=>{});
// console.log(pr);

// let pr=new Promise((reslove,reject)=>{
//     //reslove("promise was resolved successfully");
//     reject("it was failed");  
// })
// console.log(pr);

// let loveResult=new Promise((resolve,reject)=>{
//    setTimeout(()=>{
//      let res=true;
//     if(res)
//         resolve("😁");
//     else
//         reject("😡😠");
//    },5000)
// })
// console.log(loveResult);

// let foodStatus=new Promise((resolve,reject)=>{
//     if(true)
//         resolve("Food is ready to serve");
//     else
//         reject("oops!....sorry we ran out of items");
// })
// console.log(foodStatus);
// function order(){
//     alert("Your order is placed check console for further updates")
//     setTimeout(()=>{
//     foodStatus.then((res)=>console.log(res));
//     foodStatus.catch(a=>console.log(a));
//     },5000);
// }

function boil(){
    console.log("boil the water");
    return true;
}
function masala(){
    console.log("put the masala");
    return true;
}
function addMaggie(){
    console.log("add the maggie");
    return true;
}
function serve(){
    console.log("serve the hot maggie");
    return true;
}

let foodStatus=new Promise((resolve,reject)=>{
    if(boil()){
        if(masala()){
            if(addMaggie()){
                if(serve()){
                    resolve("Done with execution");
                }
                else{
                    reject("Item is not prepared");
                }
            }
            else{
                reject("Maggie is not prepared");
            }
        }
        else{
            reject("masala is not there");
        }
    }
    else{
        reject("Water is not boiled");
    }
});
foodStatus.then(res=>console.log(res));
foodStatus.catch(res=>console.log(res));
