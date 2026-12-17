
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
var avatar = new GameObject();
var wall = new GameObject();
var level = new GameObject();
var sword = new GameObject();
var bad = new GameObject();
var wall = [];

var redTankSprite = new GameObject();
redTankSprite.setImage("#gTank");
avatar.health = 2000;
var boostSpeed = 0;
var boostCooldown = 0;

// var turretHead = new GameObject(); 
var enemyTurrets = [];

var turretHead = new GameObject;
turretHead.setImage("#tHead");
turretHead.img.scale.x = 0.85
turretHead.img.scale.y = 0.85
turretHead.x = 1400
turretHead.y = 250
turretHead.world = level;
turretHead.turretShootCooldown = 0;
turretHead.health = 400;
enemyTurrets.push(turretHead);

var turretHead2 = new GameObject;
turretHead2.setImage("#tHead");
turretHead2.img.scale.x = 0.85
turretHead2.img.scale.y = 0.85
turretHead2.x = 0
turretHead2.y = 250
turretHead2.world = level;
turretHead2.turretShootCooldown = 0;
turretHead2.health = 400;
enemyTurrets.push(turretHead2);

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






function init() {
    state = menu

    avatar.color = `gray`;




    level.x = 0;
    level.y = 0;

    wall[0] = new GameObject();
    wall[0].h = 20;
    wall[0].w = 500;
    wall[0].color = `purple`
    wall[0].x = c.width / 2;
    wall[0].y = 100
    wall[0].world = level

    wall[1] = new GameObject();
    wall[1].h = 400;
    wall[1].w = 24;
    wall[1].color = `purple`
    wall[1].x = 700;
    wall[1].y = c.height / 2
    wall[1].world = level

    wall[2] = new GameObject();
    wall[2].h = 400;
    wall[2].w = 24;
    wall[2].color = `purple`
    wall[2].x = 200;
    wall[2].y = c.height / 2
    wall[2].world = level

    wall[3] = new GameObject();
    wall[3].w = 400;
    wall[3].h = 24;
    wall[3].color = `purple`
    wall[3].x = c.width / 2
    wall[3].y = c.height - 100
    wall[3].world = level

    sword.color = `#000000`;

    redTankSprite.img.scale.x = 0.5
    redTankSprite.img.scale.y = 0.5



}

init();

/*---------------Game Screens (states)----------------*/
function menu() {

    //put the button on the screen
    button.x = c.width / 2
    //If the button object is clicked start the game
    if (clicked(button)) {
        state = game
        //move the button so it's no longer clickable.

        button.x = 10000
    }

    //draws a shape for a button
    button.render()
    //draws the text on the button
    ctx.save()
    ctx.textAlign = `center`
    ctx.fillStyle = `#000000`
    ctx.font = `bold 20px Arial`
    ctx.fillText(`START`, button.x, button.y + 6)
    ctx.restore()
}

function win() {

}
function lose() {

}

function game() {






    redTankSprite.angle = Math.atan2(mouse.y - redTankSprite.y, mouse.x - redTankSprite.x) * 180 / Math.PI + 90;
    avatar.angle = Math.atan2(mouse.y - redTankSprite.y, mouse.x - redTankSprite.x) * 180 / Math.PI + 90;






    if (shootCooldown > 0) {
        shootCooldown--;
    }
    if (mouse.pressed && shootCooldown <= 0) {
        let bullet = new GameObject();

        bullet.x = avatar.x - level.x;
        bullet.y = avatar.y - level.y;
        bullet.world = level;
        bullet.w = 12;
        bullet.h = 12;
        bullet.color = `yellow`;
        bullet.damage = 25;
        let angle = Math.atan2(mouse.y - avatar.y, mouse.x - avatar.x);
        let barrelLength = 30;

        bullet.x += Math.cos(angle) * barrelLength;
        bullet.y += Math.sin(angle) * barrelLength;
        let speed = 20;

        bullet.vx = Math.cos(angle) * speed;
        bullet.vy = Math.sin(angle) * speed;

        bullets.push(bullet);
        console.log("Bullet count:", bullets.length);


        shootCooldown = 3;
    }



    sword.x = 10000;
    if (boostCooldown > 0) {
        boostCooldown--;
    }
    if (sp == true && boostCooldown <= 0) {
        boostSpeed = 2;
        boostCooldown = 100;

    }
    else {
        boostSpeed = 0;
    }

    if (a == true) {

        avatar.vx += -(1 + boostSpeed);
    }
    if (d == true) {

        avatar.vx += (1 + boostSpeed);
    }
    if (w == true) {

        avatar.vy += -(1 + boostSpeed);
    }
    if (s == true) {

        avatar.vy += (1 + boostSpeed);
    }

    if (up == true) {
        sword.x = avatar.top().x;
        sword.y = avatar.top().y;
        sword.w = 12;
        sword.h = 100;
    }
    if (down == true) {
        sword.x = avatar.bottom().x;
        sword.y = avatar.bottom().y;
        sword.w = 12;
        sword.h = 100;
    }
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

    sword.render();
    avatar.render();
    redTankSprite.graphic();

    ctx.fillStyle = "Black";
    ctx.font = "30px Arial";
    ctx.fillText(`Health: ${avatar.health}`, 30, 80);

    ctx.fillStyle = "Black";
    ctx.font = "20px Arial";
    if (turretHead.health > 0) {
        ctx.fillText(`Turret 1 Health: ${turretHead.health}`, 30, 110);
    } else {
        ctx.fillText(`Turret 1 Destroyed!`, 30, 110);
    }

    if (turretHead2.health > 0) {
        ctx.fillText(`Turret 2 Health: ${turretHead2.health}`, 30, 135);
    } else {
        ctx.fillText(`Turret 2 Destroyed!`, 30, 135);
    }
   



    for (let i = 0; i < enemyTurrets.length; i++) {
        let turretX = enemyTurrets[i].x + level.x;
        let turretY = enemyTurrets[i].y + level.y;

        let dx = avatar.x - turretX;
        let dy = avatar.y - turretY;
        enemyTurrets[i].angle = Math.atan2(dy, dx) * 180 / Math.PI - 180;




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
            let angle = Math.atan2(dy, dx);
            let barrelLength = 30;

            turretBullet.x += Math.cos(angle) * barrelLength;
            turretBullet.y += Math.sin(angle) * barrelLength;
            let speed = 20;

            turretBullet.vx = Math.cos(angle) * speed;
            turretBullet.vy = Math.sin(angle) * speed;

            turretBullets.push(turretBullet);
            console.log("Bullet count:", turretBullet.length);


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


        if (turretBullets[i].overlaps(avatar)) {
            hitWall = true;
            avatar.health -= turretBullet.damage;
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
    console.log(bullets.length);

    if( avatar.health <= 0 || enemyTurrets.length == 0){
        state = menu
    }




    //ctx.drawImage(redTankSprite.image, avatar.x -40 , avatar.y - 58, 80, 110);

}
