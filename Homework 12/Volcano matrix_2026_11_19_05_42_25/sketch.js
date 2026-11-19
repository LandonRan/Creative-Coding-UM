var mspeed = 5;
var x = 100;
var y = 100;
var dia = 40;
var xx;
var yy;
var speed;
var xxx;
var yyy;
var speeds;
var mousex = 0;
var mousey = -50;

function setup() {
  createCanvas(700,700);
  xx = random(150,550);
  yy = random(300,500);
  speed = random (5,9);
  xxx = random(300,550);
  yyy = random(150,500);
  speeds = random (9,14);
}

function draw() {
  Move()
  Box()
  Orb()
  IllusionBox()
  Exit()
  MouseOrb()
  MainOrb()
}

function Box()
{
  strokeWeight(6)
  fill(300);
  rect(50,50,600);
  fill(0);
  rect(70,70,560);
  rect(570,550,80);
}

function IllusionBox()
{
  fill(0,64,140);
  noStroke();
  rect(0,0,700,50);
  rect(0,650,700,50);
  rect(0,0,50,700);
  rect(650,0,50,700);
}

function Move()
{
   if (keyIsDown('s')) {
    y +=mspeed;
  } else if (keyIsDown('w')) {
    y -=mspeed;
  }
  if (keyIsDown('d')) {
    x+=mspeed;
  }
  else if (keyIsDown('a')) {
    x-=mspeed;
  }
  Prevent()
}

function Prevent()
{
  if (x >= 615 && y <= 570) {
    x-=5;
  }
  else if (x <= 85) {
    x+=5;
  }
  if (y <= 85) {
    y+=5;
  }
  else if (y >= 615 && x <= 660) {
    y-=5;
  }
  if (y == yy + 10 && x == xx + 10) {
    y = 100
  }
}

function MainOrb()
{
  strokeWeight(2)
  stroke(0)
  fill(400)
  circle(x,y,dia)
}

function Orb()
{
  fill(200,0,100)
  circle(xx,yy,60);
  OrbMove()
  fill(0,200,100)
  circle(xxx,yyy,30);
  OrbTwoMove()
}

function OrbMove()
{
  if (xx >= 600 || xx <= 105) {
    speed *= -1;
    yy = random(250,600)
  }
  xx += speed;
}

function OrbTwoMove()
{
  if (yyy >= 700) {
    yyy = 0;
    xxx = random(300,550)
  }
  yyy += speeds;
}

function MouseOrb()
{
  fill(100,0,200)
  circle(mousex, mousey, 80);
}

function Exit()
{
  fill(200,0,0);
  textSize(30);
  text('EXIT',580,600);
  Win()
}

function Win()
{
  fill(200,0,200)
  textSize(100)
  if (x >= 740)  {
    text('You Won!!!!',100,375)
    mspeed = 0
  }
}

function mousePressed()
 {
  mousex = mouseX;
  mousey = mouseY; 
 }