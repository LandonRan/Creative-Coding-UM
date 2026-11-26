var mspeed = [];
var x = [];
var y = [];
var dia = [];
var f = [];
var fi = [];
var fil = [];
var mousex = 0;
var mousey = -50;

function setup() {
  x[0] = 100;
  y[0] = 100;
  mspeed[0] = 5;
  createCanvas(700,700);
  for (var i = 1; i < 9; i++) {
    x[i] = random(150,600);
    y[i] = random(150,600);
    dia[i] = random(20,100);
    mspeed[i] = random (5,14);
    f[i] = random((1, 4)*100);
    fi[i] = random((1, 4)*100);
    fil[i] = random((1, 4)*100);
  }
  dia[1] = 60
  dia[2] = 30
  f[1] = 200
  fi[1] = 0
  fil [1] = 100
  f[2] = 0
  fi[2] = 200
  fil [2] = 100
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
    y[0] +=mspeed[0];
  } 
  else if (keyIsDown('w')) {
    y[0] -=mspeed[0];
  }
  if (keyIsDown('d')) {
    x[0]+=mspeed[0];
  }
  else if (keyIsDown('a')) {
    x[0]-=mspeed[0];
  }
  Prevent()
}

function Prevent()
{
  if (x[0] >= 615 && y[0] <= 570) {
    x[0]-=5;
  }
  else if (x[0] <= 85) {
    x[0]+=5;
  }
  if (y[0] <= 85) {
    y[0]+=5;
  }
  else if (y[0] >= 615 && x[0] <= 660) {
    y[0]-=5;
  }
}

function MainOrb()
{
  strokeWeight(2)
  stroke(0)
  fill(400)
  circle(x[0],y[0],40)
}

function Orb()
{
  OrbMove()
  OrbTwoMove()
  for (var i = 1; i < 9; i++) {
    fill(f[i],fi[i],fil[i])
    circle(x[i],y[i],dia[i])
  }
}

function OrbMove()
{
  if (x[1] >= 600 || x[1] <= 105) {
    mspeed[1] *= -1;
    y[1] = random(250,600)
  }
  x[1] += mspeed[1];
  for (var i = 3; i < 6; i++) {
    if (x[i] >= 700) {
      x[i] = 0;
    }
    x[i] += mspeed[i]
    }
  for (var i = 6; i < 9; i++) {
    if (y[i] >= 700) {
      y[i] = 0;
    }
      y[i] += mspeed[i]
    }
}

function OrbTwoMove()
{
  if (y[2] >= 600 || y[2] <= 105) {
    mspeed[2] *= -1;
    x[2] = random(300,550)
  }
  y[2] += mspeed[2];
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
  if (x[0] >= 740)  {
    text('You Won!!!!',100,375)
    mspeed[0] = 0
  }
}

function mousePressed()
 {
  mousex = mouseX;
  mousey = mouseY; 
 }