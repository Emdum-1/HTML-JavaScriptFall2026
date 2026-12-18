/*-------------------------------
Booleans to store whether a specific button is pressed or not
 --------------------------------*/
var w = false;
var a = false;
var s = false;
var d = false;
var sp = false;
var up = false;
var down = false;
var left = false;
var right = false;
var shift = false;
var eKey = false;
var rKey = false;
var mouse = {
    x: 0,
    y: 0,
    pressed: false,
    rightPressed: false,
    world: { x: 0, y: 0 }
}

/*---Key Press Code-----------*/

document.addEventListener(`keydown`, press);
function press(e) {
    console.log(e.keyCode)
    if (e.keyCode == 87) { w = true }
    if (e.keyCode == 83) { s = true; }
    if (e.keyCode == 65) { a = true; }
    if (e.keyCode == 68) { d = true; }
    if (e.keyCode == 38) { up = true; }
    if (e.keyCode == 40) { down = true; }
    if (e.keyCode == 37) { left = true; }
    if (e.keyCode == 39) { right = true; }
    if (e.keyCode == 32) { sp = true; }
    if (e.keyCode == 30) { shift = true }
    if (e.keyCode == 69) { eKey = true; }
    if (e.keyCode == 82) { rKey = true; }
}

/*---Key Release Code-----------*/
document.addEventListener(`keyup`, release);
function release(e) {
    if (e.keyCode == 87) { w = false; }
    if (e.keyCode == 83) { s = false; }
    if (e.keyCode == 65) { a = false; }
    if (e.keyCode == 68) { d = false; }
    if (e.keyCode == 38) { up = false; }
    if (e.keyCode == 40) { down = false; }
    if (e.keyCode == 37) { left = false; }
    if (e.keyCode == 39) { right = false; }
    if (e.keyCode == 32) { sp = false; }
    if (e.keyCode == 30) { shift = false }
    if (e.keyCode == 69) { eKey = false; }
    if (e.keyCode == 82) { rKey = false; }
}

var mouse = { x: 0, y: 0, pressed: false, world: { x: 0, y: 0 } }

document.addEventListener(`mousemove`, move)
document.addEventListener(`mouseup`, rest)
document.addEventListener(`mousedown`, action)
document.addEventListener("contextmenu", function(e) {
    e.preventDefault();
});

function move(e) {
    const rect = c.getBoundingClientRect()
    mouse.x = e.clientX - rect.left
    mouse.y = e.clientY - rect.top

    // console.log(mouse.x, mouse.y);
}
function action(e) {
    if (e.button == 0) {
        mouse.pressed = true;
    }

    if (e.button == 2) {
        mouse.rightPressed = true;
    }
}

function rest(e) {
    if (e.button == 0) {
        mouse.pressed = false;
    }

    if (e.button == 2) {
        mouse.rightPressed = false;
    }
}
function clicked(_obj) {
    if (_obj.isOverPoint(mouse) && mouse.pressed == true) {
        return true
    }
    return false;
}