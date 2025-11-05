let diam = 10;
let hawks = [];
let snakes = [];
let rabbits = [];
let vConst = 9;

class Rabbit {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.seed = random(0, 100000);
    this.lastSplit = millis() + random(-2000, 2000);
    
    this.xV = noise(this.seed+(millis()/1000));
    this.yV = noise(0,this.seed+(millis()/1000));
  }

  display() {
    fill(100,100,100);
    ellipse(this.x, this.y, 30);
  }

  move(index) {
    this.x += this.xV;
    this.y += this.yV;
    this.xV = (noise(this.seed+(millis()/1000))-0.5) * vConst * .75;
    this.yV = (noise(0,this.seed+(millis()/1000))-0.5) * vConst * .75;
    this.x = truemod(this.x, windowWidth);
    this.y = truemod(this.y, windowHeight);
    if(millis()-this.lastSplit > 1000){
      if(rabbits.length<150){
        rabbits.push(new Rabbit(this.x,this.y));
      }
      this.lastSplit = millis();
    }
    for(let i=0; i<rabbits.length; i++){
      if(index != i){
        if(dist(this.x,this.y,rabbits[i].x,rabbits[i].y) < diam){
          this.lastSplit = millis();
        }
      }
    }
  }
}


class Snake {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.seed = random(0, 100000);
    this.hunger = millis() + random(-5000, 5000);
    
    this.xV = noise(this.seed+(millis()/1000));
    this.yV = noise(0,this.seed+(millis()/1000));
  }

  display() {
    fill(0,170,0);
    ellipse(this.x, this.y, 30);
  }

  move(index) {
    this.x += this.xV;
    this.y += this.yV;
    this.xV = (noise(this.seed+(millis()/1000))-0.5) * vConst;
    this.yV = (noise(0,this.seed+(millis()/1000))-0.5) * vConst;
    this.x = truemod(this.x, windowWidth);
    this.y = truemod(this.y, windowHeight);
    for(let i=0; i<rabbits.length; i++){
      if(dist(this.x,this.y,rabbits[i].x,rabbits[i].y) < diam*2){
        this.hunger = millis();
        rabbits.splice(i,1);
        snakes.push(new Snake(this.x, this.y));
      }
    }
    if(millis()-this.hunger > 8000){
      snakes.splice(index,1);
    }
  }
}


class Hawk {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.seed = random(0, 100000);
    this.hunger = millis() + random(-5000, 5000);
    
    this.xV = noise(this.seed+(millis()/1000));
    this.yV = noise(0,this.seed+(millis()/1000));
  }

  display() {
    fill(180,40,0);
    ellipse(this.x, this.y, 30);
  }

  move(index) {
    this.x += this.xV;
    this.y += this.yV;
    this.xV = (noise(this.seed+(millis()/1000))-0.5) * vConst;
    this.yV = (noise(0,this.seed+(millis()/1000))-0.5) * vConst;
    this.x = truemod(this.x, windowWidth);
    this.y = truemod(this.y, windowHeight);
    for(let i=0; i<snakes.length; i++){
      if(dist(this.x,this.y,snakes[i].x,snakes[i].y) < diam*2){
        this.hunger = millis();
        snakes.splice(i,1);
        if(random([true,false])){
          hawks.push(new Hawk(this.x, this.y));
        }
      }
    }
    /*
    for(let i=0; i<rabbits.length; i++){
      if(dist(this.x,this.y,rabbits[i].x,rabbits[i].y) < diam*2){
        this.hunger = millis();
        rabbits.splice(i,1);
        snakes.push(new Snake(this.x, this.y));
      }
    }*/
    if(millis()-this.hunger > 3000){
      hawks.splice(index,1);
    }
  }
}


function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  for(let i=0; i<40; i++){
    rabbits.push(new Rabbit(random(0,windowWidth),random(0,windowHeight)));
  }
  for(let i=0; i<40; i++){
    snakes.push(new Snake(random(0,windowWidth),random(0,windowHeight)));
  }
  for(let i=0; i<20; i++){
    hawks.push(new Hawk(random(0,windowWidth),random(0,windowHeight)));
  }
}

function draw() {
  background(220);
  for(let i=0; i<rabbits.length; i++){
    rabbits[i].move(i);
  }
  for(let i=0; i<rabbits.length; i++){
    rabbits[i].display();
  }
  for(let i=0; i<snakes.length; i++){
    snakes[i].move(i);
  }
  for(let i=0; i<snakes.length; i++){
    snakes[i].display();
  }
  for(let i=0; i<hawks.length; i++){
    hawks[i].move(i);
  }
  for(let i=0; i<hawks.length; i++){
    hawks[i].display();
  }
}

function truemod(a, b,){
  return ((a % b) + b) % b;
}






const btn = document.getElementById('backBtn');
let jitterInterval;

function startJitter() {
jitterInterval = setInterval(() => {
    const x = Math.random() * 2 - 1; // random offset between -2 and 2
    const y = Math.random() * 2 - 1;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}, 50);
}

function stopJitter() {
clearInterval(jitterInterval);
btn.style.transform = '';
}

// Always jitter slightly, stronger when hovered
startJitter();

btn.addEventListener('mouseenter', () => {
clearInterval(jitterInterval);
jitterInterval = setInterval(() => {
    const x = Math.random() * 12 - 6;
    const y = Math.random() * 12 - 6;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}, 5);
});

btn.addEventListener('mouseleave', () => {
stopJitter();
startJitter();
});