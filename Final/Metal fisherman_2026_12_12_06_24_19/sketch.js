var x = [];
var y = [];
var xx = 300;
var yy = 1950;
var yyy;
var speed = [];
var grav = 0;
var f = [];
var fi = [];
var fil = [];
var randi = [];
var crandi = 6;
var size = [];
var stop = false
var mousex = 0;
var mousey = -50;

function setup() {
  createCanvas(600, 2000);
  x[0] = 0;
  y[0] = 1980;
  x[1] = 50;
  y[1] = 1750;
  x[14] = 300;
  y[14] = 220
  x[15] = -100
  y[15] = -100
  size[0] = 25
  size[1] = 255
  size[2] = 0
  size[3] = 0
  var yyy = 1850
  for (var i = 1; i < 13; i++) {
    y[i] = yyy
    x[i] = floor(random(0,500));
    yyy -= floor(random(125,150));
    f[i] = random((1, 4)*100);
    fi[i] = random(floor((1, 5))*100);
    fil[i] = random(floor((1, 5))*100);
  }
  for (var i = 1; i < 5; i++) {
    randi[i] = crandi
    crandi += floor(random(1,4))
  }
  for (var i = 3; i < 8; i++) {
    speed[i] = floor(random(3,7))
  }
  speed[0] = 5;
  speed[1] = 7;
  speed[2] = 5;
  setInterval(Thing, floor(random(20000,40000)));
}

function draw() {
  strokeWeight(2)
  background(0);
  Back();
  stroke(0);
  fill(500)
  circle(xx,yy,50);
  fill(0,200,100)
  rect(x[0],y[0],600,200)
  fill(f[1],fi[1],fil[1])
  rect(x[1],y[1],100,20)
  for (var i = 2; i < 13; i++) {
    fill(f[i],fi[i],fil[i])
    rect(x[i],y[i],100,20)
  }
  rect(x[14],y[14],100,20)
  Gone()
  if (stop == false) {
  Move()
  Gravity()
  Fun()
  }
  WinPlat()
  Text()
  strokeWeight(0)
  fill(75,0,0)
  rect(x[15],y[15],20,20)
}

function Back() {
  noStroke()
  fill(15,56,105)
  rect(0,400,600,400)
  ellipse(300,390,700,150)
  fill(35,106,155)
  rect(0,800,600,400)
  ellipse(300,790,700,150)
  fill(55,156,205)
  rect(0,1200,600,400)
  ellipse(300,1190,700,150)
  fill(75,196,245)
  rect(0,1600,600,400)
  ellipse(300,1590,700,150)
}

function Move()
{
  if (keyIsDown('w')) {
    yy -= speed[1];
  } 
  if (keyIsDown('d')) {
    xx += speed[0];
  }
  else if (keyIsDown('a')) {
    xx -= speed[0];
  }
  if (xx >= 651) {
    xx = -50
  }
  if (xx <= -51) {
    xx = 650
  }
}

function Gravity() {
  for (var i = 1; i < 15; i++) {
    if (yy >= y[i] && xx >= x[i]-20 && xx <= x[i]+120 && yy <= y[i]+40) {
      speed[1] = 0
  }
  }
  for (var i = 1; i < 15; i++) {
  if (yy <= y[i]-15 && xx >= x[i]-15 && xx <= x[i]+115 && yy >= y[i]-30) {
    yy = y[i]-25
    grav = 0
    if (stop == false) {
    speed[1] = 7
    }
    return
  }
    if (yy <= 100 && xx >= -50 && xx <= 210 && yy >=75) {
    yy = 75
    grav = 0
    if (stop == false) {
    speed[1] = 7
    }
    return
  }
  }
  if (yy <= y[0]-30) {
    yy += grav
    grav += 0.15
  }
  else {
    yy = y[0]-25
    grav = 0
    if (stop == false)  {
    speed[1] = 7
    }
  }
}

function WinPlat() {
  rect(0,100,200,30)
  textSize(size[0])
  fill(300,0,0)
  textFont('Georgia')
  text('Get Here',50,60)
  if (yy <= -50 && xx <=200) {
    speed[0] = 0;
    speed[1] = 0;
    grav = 0;
    fill(300,300,300,size[2])
    textSize(70)
    text("You've Escaped",50,200)
    text("The Atmosphere!",30,280)
    textSize(20)
    text("(I Don't Know Why You Did That)",150,320)
    size[2] += 1
  }
}

function Fun() {
  for (var i = 2; i < 5; i++) {
  if (x[randi[i]] >= 500) {
    speed[i] *=-1
  }
  else if (x[randi[i]] <= 0) {
    speed[i] *=-1
  }
  x[randi[i]] +=speed[i]
}
}

function Text()  {
  fill(300)
  textSize(size[0])
  textFont('Georgia')
  text('Scroll Down',400,60)
  text('With Scroll',405,90)
  text('Wheel',430,120)
  if (yy <= 1700) {
    size[0] = 0
  }
  stroke(0,0,0,size[1])
  fill(300,300,300,size[1])
  rect(190,1710,220,170)
  fill(0,0,0,size[1])
  textSize(50)
  textFont('Georgia')
  text('W',275,1800)
  text('S',215,1850)
  text('A',350,1850)
  textSize(30)
  text('Jump',265,1750)
  text('Left',200,1800)
  text('Right',330,1800)
  if (yy <= 1875) {
    size[1] -= 20;
  }
  strokeWeight(5)
  stroke(0,0,0,size[3])
  fill(255,255,255,size[3])
  textSize(40)
  text('It has appeared',160,yy-100)
  text('Click It',230,yy-50)
  stroke(255,255,255,size[3])
  fill(75,0,0,size[3])
  text('It',160,yy-100)
  text('It',328,yy-50)
}

function Thing() {
  grav = 0
  stop = true
  x[15] = floor(random(0,550))
  y[15] = floor(random(0,1850))
  print('yueah')
  size[3] = 255
}

function mousePressed()
 {
   print('uhuh')
  mousex = mouseX
  mousey = mouseY
 }

function Gone() {
  if (mousex <= x[15]+20 && mousex >= x[15] && mousey >= y[15] && mousey <= y[15]+20) {
    stop = false
    x[15] = -100
    y[15] = -100
    print('yuhuh')
    size[3] = 0
  }
}