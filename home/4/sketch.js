
let zoom = 100;
let blades = 30;
let detail = 7;

function setup() {
  frameRate(30);
  createCanvas(windowWidth, windowHeight);
  fill(100);
  stroke(70,155,0);
  angleMode(DEGREES);
}

function draw() {
  background(100);
  push();
  for(let i=0; i<blades; i++){
    push();
    translate((i+0.5)*width/blades,height);
    rotate(270);
    for(let j=0; j<detail; j++){
      strokeWeight(2*(detail-j)+1);
      rotate((noise(i/blades+(0.4*frameCount/20),0.3*j/detail)-0.7)*100);
      line(0,0,150/(j+1),0);
      translate(150/(j+1),0);
    }
    pop();
  }
  /*for(let i=0; i<detail; i++){
    line(0,0,100,0)
    translate(100,0);
  }*/
  /*for(let i=0; i<x_freq; i++){
    for(let j=0; j<y_freq; j++){
      let xpos = (i+0.5)*width/x_freq;
      let ypos = (j+0.5)*height/x_freq;
      fill(noise(xpos/zoom,ypos/zoom)*255);
      circle(xpos,ypos,width/x_freq);
    }
  }*/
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