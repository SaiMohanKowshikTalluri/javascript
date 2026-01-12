function bounce() {
    var area = document.getElementById("bounce-area");

    var ball = document.createElement("div");
    ball.id = "bounce";

    var size = Math.floor((Math.random()*60)+30);
    var left = Math.floor(Math.random()*95);
    var r = Math.floor(Math.random()*256);
    var g = Math.floor(Math.random()*256);
    var b = Math.floor(Math.random()*256);

    ball.style.cssText = `
    height : ${size}px;
    width : ${size}px;
    left : ${left}%;
    background-color: rgb(${r}, ${g}, ${b});`

    area.appendChild(ball);
}