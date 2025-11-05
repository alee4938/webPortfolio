let count = 50;
let x = Array(count);
let y = Array(count);
let mindist = 200;
let diameter = 8;

function setup() {
  createCanvas(windowWidth, windowHeight);
  for(let i=0; i<count; i++){
    x[i] = random(windowWidth);
    y[i] = random(windowHeight);
  }
}

function draw() {
  background(0);
  for(let i=0; i<count; i++){
    let d = dist(x[i],y[i],mouseX,mouseY);
    let xpos = lerp(x[i],mouseX,Math.pow(Math.min(mindist/d,1),5));
    let ypos = lerp(y[i],mouseY,Math.pow(Math.min(mindist/d,1),5));
    strokeWeight(4);
    colorMode(HSB);
    stroke(lerp(0,255,Math.pow(Math.min(mindist/d,1),5)),255,255);
    line(x[i],y[i],xpos,ypos);
    noStroke();
    circle(x[i],y[i],diameter);
    circle(xpos,ypos,diameter/2);
  }
}

function dist(x1,y1,x2,y2){
  return Math.pow(Math.pow(Math.abs(x2-x1),2)+Math.pow(Math.abs(y2-y1),2),0.5);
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