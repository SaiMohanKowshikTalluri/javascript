console.log("Hello");
setTimeout(()=>{
    console.log("Start");
},1000);
console.log("World");
setTimeout(()=>{
    console.log("End");
},5000);

//asyncronous
function boil(callback){
    console.log("boil the water");
    callback();
}
function masala(callback){
    console.log("put the masala");
    callback();
}
function addMaggie(callback){
    console.log("add the maggie");
    callback();
}
function serve(lastStep){
    console.log("serve the hot maggie");
    lastStep();
}
boil(()=>{
    masala(()=>{
        addMaggie(()=>{
            serve(()=>{
                console.log("Done with execution");
            });
        });
    });
});