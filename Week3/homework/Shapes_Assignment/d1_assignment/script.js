var canvas = document.getElementById("canvas")
var ctx = canvas.getContext("2d"); 

// ctx.fillStyle = "yellow";
// ctx.fillRect(canvas.width/2 - 25, canvas.height/2 - 25, 50, 50);

ctx.fillStyle = "yellow";
ctx.fillRect(85, 302, 100, 100);
ctx.lineWidth = 5;
ctx.strokeStyle = "black";
ctx.strokeRect(85, 302, 100, 100);

ctx.fillStyle = "#ffff00";
ctx.beginPath();
ctx.arc(385.5,442,66.5,0,2*Math.PI);
ctx.fill();
ctx.lineWidth = 5;
ctx.strokeStyle = "red;"
ctx.stroke();


ctx.strokeStyle = "black";
ctx.lineWidth = 5;
ctx.beginPath();
ctx.moveTo(85,683);
ctx.lineTo(280, 550);
ctx.strokeStyle = "rgb(255,0,0)";
ctx.stroke();