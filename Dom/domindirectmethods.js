// var msg=document.getElementById("dom");
// console.log(msg);
// msg.innerHTML="<u>Hello Everyone</u>";
// var date=new Date();

//document.getElementById("date").textContent="Date";
// document.getElementById("date").innerHTML=`${new Date().toLocaleDateString()}`;
// dateElement.style.color="crimson";
// dateElement.style.backgroundColor="yellow";
// var dateElement=document.getElementById("date");
// document.getElementById("date").style.cssText=`color:crimson;
//             background-color:yellow;
//             padding:10px 20px;
//             border-radius:10px;`;
// document.body.style.backgroundColor="lightBlue";
// document.getElementById("date").innerHTML=`<u>${date.toLocaleDateString()}</u>`;
// document.getElementById("date").className="demo";
// document.getElementById("date").id="item";
// document.getElementById("time").innerHTML=`${date.toLocaleTimeString()}`;

// var classElement=document.getElementsByClassName("date");
// console.log(classElement);
// console.log(classElement[0]);
// console.log(classElement[1]);
// classElement[0].id="uniqueDate";
// classElement[1].id="uniqueTime";

// var tagElementSpan=document.getElementsByTagName("span");
// console.log(tagElementSpan);
// var tagElementH2=document.getElementsByTagName("h2");
// console.log(tagElementH2);
// tagElementH2[1].style.textAlign="center";

console.log(document.querySelector("#dom"));//fecthces 1st occurence
console.log(document.querySelector(".date"));//fecthces 1st occurence
console.log(document.querySelectorAll("h2"));//fecthces all occurence
console.log(document.querySelectorAll(".date"));//fecthces all occurence
//document.querySelector(".date").style.color="blue";
//document.querySelector("#dom").style.color="blue";
var a=document.querySelectorAll("h2");
a[0].style.cssText=`color:blue;background-color:black;text-align:center;`;//we can apply any property we can fetch  it and apply

