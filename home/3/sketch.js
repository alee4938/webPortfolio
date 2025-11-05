let xLoc = [], yLoc = [];
let numSegments = 30;

let diameter =100;



function setup() {
  createCanvas(windowWidth, windowHeight);
  
  for(let i = 0; i<numSegments; i++){
    xLoc[i] = 0; 
    yLoc[i] = 0;  
  }
  
  noFill();
  stroke(255)
}

function draw() {
  background(0);
  
  xLoc[numSegments-1] = mouseX;
  yLoc[numSegments-1] = mouseY;
  
  for(let i = 0; i<numSegments; i++){
    xLoc[i] = xLoc[i+1]
    yLoc[i] = yLoc[i+1]
    
    let d = map(i, 0,numSegments, 0,PI);
    d = pow(d,-2);
    
    let r = d*255;
    let b = 255-d*255;
    
    stroke(r, 0,b)
    ellipse(xLoc[i], yLoc[i], d*diameter)
  }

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