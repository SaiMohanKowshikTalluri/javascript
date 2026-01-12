let marker={
    ink:"black",
    brand:"camlin",
    price:25
}
console.log(marker);
console.log(marker.price);
marker["ink"]="blue";
marker["shape"]="cylinder";
delete marker["brand"];
console.log(marker);