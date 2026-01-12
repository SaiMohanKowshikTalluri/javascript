let obj={
    x:10,
    y:20,
    z:30
}
console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(Object.entries(obj));
//Object.freeze(obj);//immutable object
Object.seal(obj);//only update is possible
obj.x=90;
obj.newValue=true;
delete obj.z;
console.log(obj);//objectMethods.js:14 {x: 90, y: 20, z: 30}