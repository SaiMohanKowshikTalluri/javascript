//id name username age
let tableTag=document.createElement("table");
let trTag=document.createElement("tr");
let thTag=document.createElement("th");
document.body.appendChild(tableTag);
tableTag.appendChild(trTag);
trTag.appendChild(thTag);
thTag.textContent="Id";
let thTag1=document.createElement("th");
trTag.appendChild(thTag1);
thTag1.textContent="Name";
thTag=document.createElement("th");
trTag.appendChild(thTag);
thTag.textContent="Username";
thTag=document.createElement("th");
trTag.appendChild(thTag);
thTag.textContent="Age";
let ids=[{
    id:1,
    name:"ramu",
    username:"ramu@",
    age:21
},
{
    id:2,
    name:"rakesh",
    username:"rakesh@4",
    age:26
},
{
    id:3,
    name:"mukesh",
    username:"mukesh@123",
    age:25
},
{
    id:4,
    name:"raju",
    username:"raju123",
    age:20
}]
var s=()=>{
    ids.map((x)=>{
    trTag=document.createElement("tr");
    tableTag.appendChild(trTag);
    let tdTag=document.createElement("td");
    trTag.appendChild(tdTag);
    tdTag.textContent=x.id;
    tdTag=document.createElement("td");
    trTag.appendChild(tdTag);
    tdTag.textContent=x.name;
    tdTag=document.createElement("td");
    trTag.appendChild(tdTag);
    tdTag.textContent=x.username;
    tdTag=document.createElement("td");
    trTag.appendChild(tdTag);
    tdTag.textContent=x.age;
    })
}
s();