let arr=[10,20,30,40,50];
//arrayName.forEach(function (storedResult,index,orrArr) { }); or
//arrayName.forEach(function () { }); or arrayName.forEach(() => { });
        //forEach will return undefined
// arr.forEach((value,index,orArr)=>{
//     console.log(value);
//     console.log(index);
//     console.log(orArr);
    
// })
// console.log(arr);
//arrayName.map(function (storedResult,index,orrArr) { }); or
//arrayName.map(function () { }); or arrayName.map(() => { });
        //map will return new array
console.log(arr.map(value=> value+1));//{11,21,31,41,51}
//arrayName.filter(function (storedResult,index,orrArr) { }); or
//arrayName.filter(function () { }); or arrayName.filter(() => { });
        //filter will return new array based on the giveen condition
console.log(arr.filter(value => value>=30));//{30,40,50}

let reduceArr=[10,20,80,90,100,11,15,13];
//syntax: arrayName.reduce((accumulator,value,index,orArray)=>{},intialValue)
//if we don't give the intialValue for the accumulator(acc) it takes zeroth index as the intialValue
console.log(reduceArr.reduce((acc,val,index,orArr)=>{
        // console.log(val);
        // console.log(index);
        return acc+val;
})
);
//for ascending order
console.log(reduceArr.sort((a,b)=>a-b));
//for descending order
console.log(reduceArr.sort((a,b)=>b-a));

let products=[
        {names:"Marker",count:9,brand:"camlin",color:"blue"},
        {names:"Marker",count:19,brand:"dom",color:"black"},
        {names:"Marker",count:9,brand:"camlin",color:"black"},
        {names:"Marker",count:29,brand:"doms",color:"red"},
        {names:"Marker",count:99,brand:"camlin",color:"black"},
        {names:"Marker",count:279,brand:"camlin",color:"black"}
]
console.log(products.filter(product=>product.brand=="camlin" && product.color=="black").reduce((acc,val)=>acc+val.count,0));