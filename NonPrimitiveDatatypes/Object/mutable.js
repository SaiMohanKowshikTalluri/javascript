let car={
    "brand":"Mahidhra",
    model:"xuv 700",
    color:["blue","black","white"],
    capacity:7,
    avilablity:true,
    "Y-O-F":2023
}
console.log(car.brand);//retrive
delete car["capacity"];//delete
car["avilablity"]=false;//update
car.price="30lakhs";//add
console.log(car);
//console.log(car."Y-O-F");//error
console.log(car["Y-O-F"])//2023

let name="lname";
// let name1={
//     name:"kowshik"
// }
let name1={
    [name]:"kowshik"
}
console.log(name1);//{lname: 'kowshik'}
