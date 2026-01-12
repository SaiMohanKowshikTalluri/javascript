let theadRow=document.getElementById("theadRow");
let tbodyRow=document.getElementById("tbodyRow");
let arr=["id","name","username","email","address","geo"];
arr.map((val)=>theadRow.innerHTML+=`<th>${val}</th>`);
let api=fetch("https://jsonplaceholder.typicode.com/users");
console.log(api);
let a=api.then((res)=>
    res.json())
a.then((data)=>{
    console.log(data);
    data.slice(0,5).map((user)=>{
    tbodyRow.innerHTML+=`
    <tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.username}</td>
    <td>${user.email}</td>
    <td>${user.address.street},${user.address.suite}<br>${user.address.city}-${user.address.zipcode}</td>
    <td>Lat:${user.address.geo.lat},Long:${user.address.geo.lng}</td>
    </tr>
`
    })
})
a.catch(res=>console.log("Failed to execute"));

let main=document.getElementById("main");
a.then((data)=>{
    console.log(data);
    data.map((user)=>{
        main.innerHTML+=`
        <div>
        <p>${user.name}</p>
        <p>${user.company.name}</p>
        <a href="#">${user.email}</a>
        <div>
        `
    })
})
a.catch(res=>console.log("Failed to execute"));