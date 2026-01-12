let api=fetch("https://api.github.com/users");
console.log(api);
let jsonData=api.then((res)=>{
    //console.log(res);
    return res.json();
})
//console.log(jsonData);
jsonData.then((res)=>{
    //console.log(res);
    //res.map(val=>console.log(val.login));
    res.map(val=>{document.body.innerHTML+=`<img src="${val.avatar_url}" width="100px" class="im1">`}); 
})
jsonData.catch(res=>console.log("Failed to execute"));