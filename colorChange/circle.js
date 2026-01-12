var container = document.querySelector("#container");

function generateCircle() {
    
    var circle = document.createElement("div");
    var w = Math.floor((Math.random() * 60)+30);                                    
    var left = Math.floor(Math.random() * 80);
    var top = Math.floor(Math.random() * 80);
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);

    circle.style.cssText = `
        width:${w}px;
        height:${w}px;
        border-radius:50%;
        position:absolute;
        top:${top}%;
        left:${left}%;
        background-color:rgb(${r},${g},${b});
    `;

    
    container.appendChild(circle);
}
