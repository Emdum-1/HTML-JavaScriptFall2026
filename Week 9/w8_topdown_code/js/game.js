
var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000 / 60
var timer = setInterval(main, fps)

function main() {
    ctx.clearRect(0, 0, c.width, c.height);
    state()
}

//setup
var state;
var button = new GameObject();
var returnButton = new GameObject();
var menuClickReady = false;
var avatar = new GameObject();
//  
var level = new GameObject();
var sword = new GameObject();
var sword2 = new GameObject();

var swordDuration = 0;
var swordCooldown = 0;
var swordDamage = 100;
var swordHits = [];

var shield = new GameObject();
var shieldDuration = 0;
var shieldCooldown = 0;

var missileCooldown = 0;
var missileDamage = 300;
var missileFireRate = 15;
var maxMissileAmmo = 2;
var missileAmmo = maxMissileAmmo;
var missileRegenTimer = 0;
var missileRegenDuration = 240;

var bad = new GameObject();
var wall = [];

var redTankSprite = new GameObject();
redTankSprite.setImage("#gTank");
avatar.health = 2000;

var maxHealth = 2000;
var bulletDamage = 25;
var fireRate = 3;
var moveSpeed = 1;
var boostPower = 2;

var boostSpeed = 0;
var boostCooldown = 0;
var boostDuration = 0;

var maxAmmo = 30;
var ammo = maxAmmo;
var reloadDuration = 120;
var reloadTimer = 0;
var reloading = false;


var lightTankButton = new GameObject();
var heavyTankButton = new GameObject();

var selectedTank = "light";
var selectedSecondary = "shield";

var shieldButton = new GameObject();
var missileButton = new GameObject();

var enemyTurrets = [];

var lightShotSound = new Audio("audio/machine-gun-trimmed.mp3");

var turretShotSound = new Audio("audio/machine-gun-burst-trimmed.mp3");

var missileSound = new Audio("audio/missile-launch-trimmed.mp3");

var heavyShotSound = new Audio("audio/tank-shoot-trimmed.mp3");

var gameMusic = new Audio("audio/echobrainz-8bit-warriors-626111.mp3");

gameMusic.volume = 0.2;
gameMusic.loop = true;

heavyShotSound.volume = 0.5;
lightShotSound.volume = 0.3;
turretShotSound.volume = 0.05;
missileSound.volume = 0.5;

// var turretHead = new GameObject;
// turretHead.setImage("#tHead");
// turretHead.img.scale.x = 0.85
// turretHead.img.scale.y = 0.85
// turretHead.x = 1400
// turretHead.y = 250
// turretHead.world = level;
// turretHead.turretShootCooldown = 0;
// turretHead.health = 400;
// enemyTurrets.push(turretHead);

// var turretHead2 = new GameObject;
// turretHead2.setImage("#tHead");
// turretHead2.img.scale.x = 0.85
// turretHead2.img.scale.y = 0.85
// turretHead2.x = 0
// turretHead2.y = 250
// turretHead2.world = level;
// turretHead2.turretShootCooldown = 0;
// turretHead2.health = 400;
// enemyTurrets.push(turretHead2);



// var turretHead2 = new GameObject();
// turretHead2.setImage("#tHead");
// turretHead2.x = 200;
// turretHead2.y = 100;
// enemies.push(turretHead2);


//var redTankSprite = { image: document.getElementById("rTank"), x: 1, y: 1, moveX: 0, moveY: 0 };
//var moveDirection = { x: 1, y: 1 };
var bullets = [];
var shootCooldown = 10;
var startCooldown = 0;


var turretBullets = [];



function createWall(x, y, width, height) {

    let newWall = new GameObject();

    newWall.x = x;
    newWall.y = y;

    newWall.w = width;
    newWall.h = height;

    newWall.color = "#a5adae";
    newWall.world = level;

    wall.push(newWall);
}



function init() {
    state = menu

    button.x = c.width / 2;
    button.y = c.height / 2 + 50;
    button.w = 220;
    button.h = 60;
    button.color = "gray";

    button.x = c.width / 2;
    button.y = c.height / 2;
    button.w = 200;
    button.h = 60;
    button.color = "gray";

    avatar.color = `gray`;


    level.x = c.width / 2 - 1600;
    level.y = c.height / 2 - 1200;

    // wall[0] = new GameObject();
    // wall[0].h = 20;
    // wall[0].w = 500;
    // wall[0].color = `purple`
    // wall[0].x = c.width / 2;
    // wall[0].y = 100
    // wall[0].world = level

    // wall[1] = new GameObject();
    // wall[1].h = 400;
    // wall[1].w = 24;
    // wall[1].color = `purple`
    // wall[1].x = 700;
    // wall[1].y = c.height / 2
    // wall[1].world = level

    // wall[2] = new GameObject();
    // wall[2].h = 400;
    // wall[2].w = 24;
    // wall[2].color = `purple`
    // wall[2].x = 200;
    // wall[2].y = c.height / 2
    // wall[2].world = level

    // wall[3] = new GameObject();
    // wall[3].w = 400;
    // wall[3].h = 24;
    // wall[3].color = `purple`
    // wall[3].x = c.width / 2
    // wall[3].y = c.height - 100
    // wall[3].world = level

    createWall(1600, 100, 3000, 40);
    createWall(1600, 2300, 3000, 40);
    createWall(100, 1200, 40, 2200);
    createWall(3100, 1200, 40, 2200);


    createWall(700, 1200, 1200, 40);
    createWall(2500, 1200, 1200, 40);


    createWall(1600, 462.5, 40, 725);
    createWall(1600, 1925, 40, 750);


    createWall(700, 525, 600, 50);
    createWall(1125, 900, 50, 300);


    createWall(2300, 525, 600, 50);
    createWall(2175, 925, 50, 250);


    createWall(425, 1775, 50, 450);
    createWall(1125, 1775, 550, 50);


    createWall(2100, 1625, 500, 50);
    createWall(2575, 1975, 50, 350);

    sword.color = "cyan";
    sword.w = 60;
    sword.h = 12;

    sword2.color = "cyan";
    sword2.w = 60;
    sword2.h = 12;

    shield.w = 110;
    shield.h = 12;
    shield.color = "black";

    redTankSprite.img.scale.x = 0.5
    redTankSprite.img.scale.y = 0.5

    returnButton.x = c.width / 2;
    returnButton.y = c.height / 2 + 100;
    returnButton.w = 220;
    returnButton.h = 50;
    returnButton.color = "gray";

    lightTankButton.x = c.width / 4;
    lightTankButton.y = c.height / 2;
    lightTankButton.w = 200;
    lightTankButton.h = 100;
    lightTankButton.color = "gray";

    heavyTankButton.x = c.width * 3 / 4;
    heavyTankButton.y = c.height / 2;
    heavyTankButton.w = 200;
    heavyTankButton.h = 100;
    heavyTankButton.color = "gray";

    shieldButton.x = c.width / 4;
    shieldButton.y = c.height / 2;
    shieldButton.w = 200;
    shieldButton.h = 100;
    shieldButton.color = "gray";

    missileButton.x = c.width * 3 / 4;
    missileButton.y = c.height / 2;
    missileButton.w = 200;
    missileButton.h = 100;
    missileButton.color = "gray";



}

function createTurret(x, y) {

    let turret = new GameObject();

    turret.setImage("#tHead");

    turret.img.scale.x = 0.85;
    turret.img.scale.y = 0.85;

    turret.x = x;
    turret.y = y;

    turret.world = level;

    turret.health = 400;
    turret.turretShootCooldown = 0;

    enemyTurrets.push(turret);
}

function spawnTurrets() {
    enemyTurrets = [];

    createTurret(325, 325);
    createTurret(1300, 325);
    createTurret(325, 975);
    createTurret(800, 725);
    createTurret(1300, 1000);

    createTurret(1825, 325);
    createTurret(2875, 325);
    createTurret(1900, 950);
    createTurret(2750, 725);
    createTurret(2900, 1000);

    createTurret(300, 1400);
    createTurret(1350, 1400);
    createTurret(625, 1700);
    createTurret(300, 2100);
    createTurret(1350, 2100);

    createTurret(1825, 1400);
    createTurret(2900, 1400);
    createTurret(2300, 1825);
    createTurret(1825, 2100);
    createTurret(2900, 2100);
}

function configureTank() {

    if (selectedTank == "light") {

        maxHealth = 2000;
        bulletDamage = 25;
        fireRate = 3;
        maxAmmo = 50;
        reloadDuration = 120;
        moveSpeed = 1;
        boostPower = 2;

        redTankSprite.setImage("#gTank");
    }

    else if (selectedTank == "heavy") {

        maxHealth = 4000;
        bulletDamage = 350;
        fireRate = 50;
        maxAmmo = 6;
        reloadDuration = 180;
        moveSpeed = 0.7;
        boostPower = 1.5;

        redTankSprite.setImage("#rTank");
    }
}


function resetGame() {



    configureTank();

    shieldDuration = 0;
    shieldCooldown = 0;
    missileCooldown = 0;
    missileAmmo = maxMissileAmmo;
    missileRegenTimer = 0;

    avatar.health = maxHealth;

    avatar.x = c.width / 2;
    avatar.y = c.height / 2;
    avatar.vx = 0;
    avatar.vy = 0;

    redTankSprite.x = avatar.x;
    redTankSprite.y = avatar.y;

    level.x = c.width / 2 - 1600;
    level.y = c.height / 2 - 1200;


    bullets = [];
    turretBullets = [];


    shootCooldown = 10;
    startCooldown = 0;
    boostCooldown = 0;
    boostSpeed = 0;
    boostDuration = 0;

    spawnTurrets();



    swordDuration = 0;
    swordCooldown = 0;
    swordHits = [];

    ammo = maxAmmo;
    reloadTimer = 0;
    reloading = false;


}

init();

/*---------------Game Screens (states)----------------*/
function menu() {

    // //put the button on the screen
    // button.x = c.width / 2
    // //If the button object is clicked start the game

    // if (!mouse.pressed) {
    //     menuClickReady = true;
    // }

    // if (menuClickReady && clicked(button)) {
    //     menuClickReady = false;
    //     state = tankSelect;
    //     button.x = 10000;
    // }

    // if (menuClickReady && clicked(button)) {
    //     menuClickReady = false;

    //     resetGame();
    //     state = game
    //     //move the button so it's no longer clickable.

    //     button.x = 10000
    // }

    //draws a shape for a button
    // button.render()
    // //draws the text on the button
    // ctx.save()
    // ctx.textAlign = `center`
    // ctx.fillStyle = `#000000`
    // ctx.font = `bold 20px Arial`
    // ctx.fillText(`START`, button.x, button.y + 6)
    // ctx.restore()

    ctx.save();
    ctx.textAlign = "center";

    // Game title
    ctx.fillStyle = "black";
    ctx.font = "bold 60px Arial";
    ctx.fillText("BLAZING TORRENT",
        c.width / 2, c.height / 2 - 50);


    button.render();
    ctx.fillStyle = "white";
    ctx.font = "bold 24px Arial";
    ctx.fillText("START", button.x, button.y + 8);
    ctx.restore();


    if (!mouse.pressed) {
        menuClickReady = true;
    }

    if (menuClickReady && clicked(button)) {
        menuClickReady = false;
        state = tankSelect;
    }
}

function tankSelect() {

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "black";
    ctx.font = "bold 40px Arial";

    ctx.fillText("SELECT YOUR TANK",
        c.width / 2, 100);

    lightTankButton.render();
    heavyTankButton.render();

    ctx.font = "bold 20px Arial";

    ctx.fillText("Light Tank",
        lightTankButton.x, lightTankButton.y);

    ctx.fillText("Heavy Tank",
        heavyTankButton.x, heavyTankButton.y);

    ctx.restore();

    if (!mouse.pressed) {
        menuClickReady = true;
    }

    if (menuClickReady && clicked(lightTankButton)) {
        selectedTank = "light";
        menuClickReady = false;
        state = secondarySelect;
    }
    else if (menuClickReady && clicked(heavyTankButton)) {
        selectedTank = "heavy";
        menuClickReady = false;
        state = secondarySelect;
    }
}

function secondarySelect() {

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "black";
    ctx.font = "bold 40px Arial";

    ctx.fillText("SELECT SECONDARY",
        c.width / 2, 100);

    shieldButton.render();
    missileButton.render();

    ctx.font = "bold 20px Arial";

    ctx.fillText("Shield",
        shieldButton.x, shieldButton.y);

    ctx.fillText("Missiles",
        missileButton.x, missileButton.y);

    ctx.restore();

    if (!mouse.pressed) {
        menuClickReady = true;
    }

    if (menuClickReady && clicked(shieldButton)) {
        selectedSecondary = "shield";
        menuClickReady = false;
        resetGame();
        gameMusic.currentTime = 0;
        gameMusic.play();
        state = game;
    }
    else if (menuClickReady && clicked(missileButton)) {
        selectedSecondary = "missiles";
        menuClickReady = false;
        resetGame();
        gameMusic.currentTime = 0;
        gameMusic.play();
        state = game;
    }
}

function win() {

    ctx.save();

    ctx.textAlign = "center";
    ctx.fillStyle = "black";
    ctx.font = "bold 60px Arial";

    ctx.fillText("Mission Completed", c.width / 2, c.height / 2 - 50);

    returnButton.render();

    ctx.font = "bold 20px Arial";
    ctx.fillText("Return to Title",
        returnButton.x, returnButton.y + 6);

    ctx.restore();

    if (!mouse.pressed) {
        menuClickReady = true;
    }

    if (menuClickReady && clicked(returnButton)) {
        menuClickReady = false;
        state = menu;
    }
}


function lose() {

    ctx.save();

    ctx.textAlign = "center";
    ctx.fillStyle = "black";
    ctx.font = "bold 60px Arial";

    ctx.fillText("Mission Failed", c.width / 2, c.height / 2 - 50);

    returnButton.render();

    ctx.font = "bold 20px Arial";
    ctx.fillText("Return to Title",
        returnButton.x, returnButton.y + 6);

    ctx.restore();

    if (!mouse.pressed) {
        menuClickReady = true;
    }

    if (menuClickReady && clicked(returnButton)) {
        menuClickReady = false;
        state = menu;
    }
}



function swordCollision(blade, enemy) {
    let dx = enemy.x + level.x - blade.x;
    let dy = enemy.y + level.y - blade.y;

    let angle = blade.angle * Math.PI / 180;

    let localX = dx * Math.cos(angle) + dy * Math.sin(angle);
    let localY = -dx * Math.sin(angle) + dy * Math.cos(angle);

    let closestX = Math.max(-blade.w / 2, Math.min(localX, blade.w / 2));
    let closestY = Math.max(-blade.h / 2, Math.min(localY, blade.h / 2));

    let distanceX = localX - closestX;
    let distanceY = localY - closestY;

    let radius = enemy.w / 2;

    return distanceX * distanceX + distanceY * distanceY <= radius * radius;
}

function game() {




    ctx.fillStyle = "#596162";
    ctx.fillRect(0, 0, c.width, c.height);

    redTankSprite.angle = Math.atan2(mouse.y - redTankSprite.y, mouse.x - redTankSprite.x) * 180 / Math.PI + 90;
    avatar.angle = Math.atan2(mouse.y - redTankSprite.y, mouse.x - redTankSprite.x) * 180 / Math.PI + 90;






    if (shootCooldown > 0) {
        shootCooldown--;
    }

    if ((rKey == true || ammo <= 0) &&
        ammo < maxAmmo && reloading == false) {

        reloading = true;
        reloadTimer = reloadDuration;
    }

    if (reloading == true) {

        reloadTimer--;

        if (reloadTimer <= 0) {
            ammo = maxAmmo;
            reloading = false;
        }
    }

    if (mouse.pressed && shootCooldown <= 0 && reloading == false) {
        let bullet = new GameObject();

        bullet.x = avatar.x - level.x;
        bullet.y = avatar.y - level.y;
        bullet.world = level;
        bullet.w = 12;
        bullet.h = 12;
        bullet.color = `yellow`;
        bullet.damage = bulletDamage;
        let angle = Math.atan2(mouse.y - avatar.y, mouse.x - avatar.x);
        let barrelLength = 30;

        bullet.x += Math.cos(angle) * barrelLength;
        bullet.y += Math.sin(angle) * barrelLength;
        let speed = 20;

        bullet.vx = Math.cos(angle) * speed;
        bullet.vy = Math.sin(angle) * speed;

        bullets.push(bullet);
        if (selectedTank == "light") {
            lightShotSound.currentTime = 0;
            lightShotSound.play();
        }
        else if (selectedTank == "heavy") {
            heavyShotSound.currentTime = 0;
            heavyShotSound.play();
        }
        ammo--;
        console.log("Bullet count:", bullets.length);


        shootCooldown = fireRate;
    }




    if (boostCooldown > 0) {
        boostCooldown--;
    }

    if (sp == true && boostCooldown <= 0 && boostDuration <= 0) {
        boostDuration = 30;
        boostCooldown = 100;
    }

    if (boostDuration > 0) {
        boostSpeed = boostPower;
        boostDuration--;
    }
    else {
        boostSpeed = 0;
    }

    if (swordCooldown > 0) {
        swordCooldown--;
    }

    if (eKey == true && swordCooldown <= 0) {
        swordDuration = 50;
        swordCooldown = 90;
        swordHits = [];
    }

    if (shieldCooldown > 0) {
        shieldCooldown--;
    }

    if (selectedSecondary == "shield" &&
        mouse.rightPressed &&
        shieldCooldown <= 0) {

        shieldDuration = 500;
        shieldCooldown = 300;
    }

    if (missileCooldown > 0) {
        missileCooldown--;
    }

    if (missileAmmo < maxMissileAmmo) {

        missileRegenTimer++;

        if (missileRegenTimer >= missileRegenDuration) {

            missileAmmo++;
            missileRegenTimer = 0;
        }
    }
    else {
        missileRegenTimer = 0;
    }

    if (selectedSecondary == "missiles" &&
        mouse.rightPressed &&
        missileCooldown <= 0 &&
        missileAmmo > 0) {

        let missile = new GameObject();

        missile.x = avatar.x - level.x;
        missile.y = avatar.y - level.y;
        missile.world = level;

        missile.w = 24;
        missile.h = 24;
        missile.color = "orange";
        missile.damage = missileDamage;

        let angle = Math.atan2(
            mouse.y - avatar.y,
            mouse.x - avatar.x
        );

        let barrelLength = 40;

        missile.x += Math.cos(angle) * barrelLength;
        missile.y += Math.sin(angle) * barrelLength;

        let speed = 12;

        missile.vx = Math.cos(angle) * speed;
        missile.vy = Math.sin(angle) * speed;

        bullets.push(missile);
        turretShotSound.currentTime = 0;
        turretShotSound.play();

        missileAmmo--;


        missileCooldown = missileFireRate;
    }

    if (a == true) {
        avatar.vx -= moveSpeed + boostSpeed;
    }

    if (d == true) {
        avatar.vx += moveSpeed + boostSpeed;
    }

    if (w == true) {
        avatar.vy -= moveSpeed + boostSpeed;
    }

    if (s == true) {
        avatar.vy += moveSpeed + boostSpeed;
    }

    // if (up == true) {
    //     sword.x = avatar.top().x;
    //     sword.y = avatar.top().y;
    //     sword.w = 12;
    //     sword.h = 100;
    // }
    // if (down == true) {
    //     sword.x = avatar.bottom().x;
    //     sword.y = avatar.bottom().y;
    //     sword.w = 12;
    //     sword.h = 100;
    // }




    if (left == true) {
        redTankSprite.angle -= 2;
        avatar.angle -= 2;


    }
    if (right == true) {
        redTankSprite.angle += 2;
        avatar.angle += 2;

    }


    avatar.vx *= .85;
    avatar.vy *= .85;

    avatar.move();


    //used to move the level. 
    var offset = { x: avatar.vx, y: avatar.vy }

    for (let i = 0; i < wall.length; i++) {
        while (wall[i].isOverPoint(avatar.bottom())) {
            avatar.vy = 0;
            avatar.y--;
            offset.y--;
        }
        while (wall[i].isOverPoint(avatar.top())) {
            avatar.vy = 0;
            avatar.y++;
            offset.y++;
        }
        while (wall[i].isOverPoint(avatar.left())) {
            avatar.vx = 0;
            avatar.x++;
            offset.x++;
        }
        while (wall[i].isOverPoint(avatar.right())) {
            avatar.vx = 0;
            avatar.x--;
            offset.x--;
        }

    }



    /*-------Level movement threshold----*/
    //if(avatar.x > 500 || avatar.x < 300)
    {
        //Level movement code
        level.x -= offset.x;
        avatar.x -= offset.x;
        level.y -= offset.y;
        avatar.y -= offset.y;
    }

    /*----- Camera Code -----------
        var dx = c.width/2 - avatar.x
        var dy = c.height/2 - avatar.y
        
        level.x += dx*.05; 
        avatar.x += dx*.05; 
        level.y += dy*.15; 
        avatar.y += dy*.15; 
    ----------------------------*/

    for (let i = 0; i < wall.length; i++) {
        wall[i].render();
    }

    if (swordDuration > 0) {

        let angle = redTankSprite.angle * Math.PI / 180;
        let distance = avatar.w / 2 + sword.w / 2;

        // Right sword
        sword.x = avatar.x + Math.cos(angle) * distance;
        sword.y = avatar.y + Math.sin(angle) * distance;
        sword.angle = redTankSprite.angle;

        // Left sword
        sword2.x = avatar.x - Math.cos(angle) * distance;
        sword2.y = avatar.y - Math.sin(angle) * distance;
        sword2.angle = redTankSprite.angle;

        sword.render();
        sword2.render();

        swordDuration--;

        for (let i = 0; i < enemyTurrets.length; i++) {
            let turret = enemyTurrets[i];
            if (swordCollision(sword, turret) ||
                swordCollision(sword2, turret))
                if (!swordHits.includes(turret)) {
                    swordHits.push(turret);
                    turret.health -= swordDamage;

                    console.log("sword hit:", turret.health);

                }
        }
    }

    if (shieldDuration > 0) {

        let angle = (redTankSprite.angle - 90)
            * Math.PI / 180;

        let distance = 65;

        shield.x = avatar.x + Math.cos(angle) * distance;
        shield.y = avatar.y + Math.sin(angle) * distance;

        shield.angle = redTankSprite.angle;

        shield.render();
    }



    avatar.render();
    redTankSprite.graphic();

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";

    ctx.fillText(
        "Turrets remaining: " + enemyTurrets.length,
        30, 110
    );

    ctx.fillText(
        "Turrets destroyed: " + (20 - enemyTurrets.length),
        30, 135
    );

    if (selectedSecondary == "missiles") {

        ctx.fillText("Missiles: " +
            missileAmmo + "/" + maxMissileAmmo,
            1000, 160);

        if (missileAmmo < maxMissileAmmo) {

            ctx.fillText("Recharging: " +
                ((missileRegenDuration - missileRegenTimer)
                    / 60).toFixed(1),
                1000, 190);
        }
    }

    ctx.fillText("Tank: " + selectedTank, 30, 165);

    ctx.fillText("Secondary: " + selectedSecondary, 30, 190);



    ctx.font = "30px Arial";
    ctx.fillText(`Health: ${avatar.health}`, 30, 80);


    ctx.font = "20px Arial";

    if (boostCooldown > 0) {
        ctx.fillText("Boost: " + (boostCooldown / 60).toFixed(1), 1000, 100);
    }
    else {
        ctx.fillText("Boost: READY", 1000, 100);
    }



    // if (turretHead.health > 0) {
    //     ctx.fillText(`Turret 1 Health: ${turretHead.health}`, 30, 110);
    // } else {
    //     ctx.fillText(`Turret 1 Destroyed!`, 30, 110);
    // }

    // if (turretHead2.health > 0) {
    //     ctx.fillText(`Turret 2 Health: ${turretHead2.health}`, 30, 135);
    // } else {
    //     ctx.fillText(`Turret 2 Destroyed!`, 30, 135);
    // }

    if (reloading == true) {
        ctx.fillText("Reloading: " +
            (reloadTimer / 60).toFixed(1), 1000, 130);
    }
    else {
        ctx.fillText("Ammo: " + ammo + "/" + maxAmmo, 1000, 130);
    }

    if (selectedSecondary == "shield") {

        if (shieldDuration > 0) {
            ctx.fillText("Shield: ACTIVE", 1000, 160);
        }

        else if (shieldCooldown > 0) {
            ctx.fillText("Shield: " +
                (shieldCooldown / 60).toFixed(1),
                1000, 160);
        }

        else {
            ctx.fillText("Shield: READY", 1000, 160);
        }
    }




    for (let i = 0; i < enemyTurrets.length; i++) {
        let turretX = enemyTurrets[i].x + level.x;
        let turretY = enemyTurrets[i].y + level.y;

        let dx = avatar.x - turretX;
        let dy = avatar.y - turretY;
        // enemyTurrets[i].angle = Math.atan2(dy, dx) * 180 / Math.PI - 180;
        let targetAngle = Math.atan2(dy, dx) * 180 / Math.PI - 180;

        let turnSpeed = 2;

        let angleDifference = targetAngle - enemyTurrets[i].angle;

        angleDifference = ((angleDifference + 180) % 360 + 360) % 360 - 180;

        if (angleDifference > turnSpeed) {
            enemyTurrets[i].angle += turnSpeed;
        }
        else if (angleDifference < -turnSpeed) {
            enemyTurrets[i].angle -= turnSpeed;
        }
        else {
            enemyTurrets[i].angle = targetAngle;
        }




        if (enemyTurrets[i].turretShootCooldown > 0) {
            enemyTurrets[i].turretShootCooldown--;
        }
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 600 && enemyTurrets[i].turretShootCooldown <= 0) {
            var turretBullet = new GameObject();

            turretBullet.x = enemyTurrets[i].x;
            turretBullet.y = enemyTurrets[i].y;
            turretBullet.world = level;
            turretBullet.w = 12;
            turretBullet.h = 12;
            turretBullet.color = `red`;
            turretBullet.damage = 10;
            // let angle = Math.atan2(dy, dx);
            let angle = (enemyTurrets[i].angle + 180) * Math.PI / 180;
            let barrelLength = 30;

            turretBullet.x += Math.cos(angle) * barrelLength;
            turretBullet.y += Math.sin(angle) * barrelLength;
            let speed = 20;

            turretBullet.vx = Math.cos(angle) * speed;
            turretBullet.vy = Math.sin(angle) * speed;

            turretBullets.push(turretBullet);

            turretShotSound.currentTime = 0;
            turretShotSound.play();

            // console.log("Bullet count:", turretBullet.length);


            enemyTurrets[i].turretShootCooldown = 3;


        }






        enemyTurrets[i].graphic();
    }
    for (let i = 0; i < turretBullets.length; i++) {
        turretBullets[i].move();
        let hitWall = false;



        for (let j = 0; j < wall.length; j++) {
            if (turretBullets[i].overlaps(wall[j])) {
                hitWall = true;
                break;
            }
        }
        turretBullets[i].render();


        if (!hitWall) {

            if (shieldDuration > 0 &&
                swordCollision(shield, turretBullets[i])) {

                hitWall = true;
            }

            else if (turretBullets[i].overlaps(avatar)) {

                hitWall = true;
                avatar.health -= turretBullets[i].damage;
            }
        }








        if (hitWall ||
            turretBullets[i].x + level.x < 0 ||
            turretBullets[i].x + level.x > c.width ||
            turretBullets[i].y + level.y < 0 ||
            turretBullets[i].y + level.y > c.height) {
            turretBullets.splice(i, 1);
            i--;
        }
        else {
            turretBullets[i].render();
        }

    }

    if (shieldDuration > 0) {
        shieldDuration--;
    }


    for (let i = 0; i < enemyTurrets.length; i++) {
        if (enemyTurrets[i].health <= 0) {
            enemyTurrets.splice(i, 1);
            i--;
        }
    }



    for (let i = 0; i < bullets.length; i++) {
        bullets[i].move();
        let hitWall = false;

        for (let j = 0; j < enemyTurrets.length; j++) {
            let turret = enemyTurrets[j];
            if (bullets[i].overlaps(turret)) {
                turret.health -= bullets[i].damage;
                hitWall = true;
                console.log(turret.health);
                break;
            }

        }


        for (let j = 0; j < wall.length; j++) {
            if (bullets[i].overlaps(wall[j])) {
                hitWall = true;
                break;
            }
        }



        bullets[i].render();
        if (hitWall ||
            bullets[i].x + level.x < 0 ||
            bullets[i].x + level.x > c.width ||
            bullets[i].y + level.y < 0 ||
            bullets[i].y + level.y > c.height) {
            bullets.splice(i, 1);
            i--;
        }

    }
    // console.log(bullets.length);

    if (avatar.health <= 0) {
        gameMusic.pause();
        state = lose;
    }
    else if (enemyTurrets.length == 0) {
        gameMusic.pause();
        state = win;
    }




    //ctx.drawImage(redTankSprite.image, avatar.x -40 , avatar.y - 58, 80, 110);

}
