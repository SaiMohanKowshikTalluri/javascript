let api=fetch("https://fakestoreapi.com/products");
//console.log(api);
let fetchData=api.then((res)=>{
    //console.log(res);
    return res.json();
})
console.log(fetchData);
fetchData.then((res)=>{
    res.filter(val=>val.category=="men's clothing").map(val1=>document.body.innerHTML+=`<img src="${val1.image}" width="100p">`);
})
fetchData.catch(res=>console.log("Failed to execute"));