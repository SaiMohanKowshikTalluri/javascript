console.log(document);
console.log(document.head);
console.log(document.body);
console.log(document.title);
document.title="Document object model";
document.title=`${new Date().toLocaleTimeString()}`;
console.log(document.title);
document.getElementById("dom").innerHTML=`${new Date().toLocaleTimeString()}`;