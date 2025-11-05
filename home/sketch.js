let jitterInterval;
const textDisplay = document.getElementById('flashing');

document.querySelectorAll('.skull').forEach(img => {
    const still = img.src;
    const gif = img.dataset.gif;
    const message = img.dataset.text;

    img.addEventListener('mouseenter', () => {
        img.src = gif;
        textDisplay.textContent = message;
        jitterInterval = setInterval(() => {
        const x = Math.random() * 16 - 8;  // -2 to 2 px
        const y = Math.random() * 16 - 8;
        textDisplay.style.transform = `translate(${x}px, ${y}px)`;
        }, 5);
    });

    img.addEventListener('mouseleave', () => {
        img.src = still;
        textDisplay.textContent = '';
        clearInterval(jitterInterval);
        textDisplay.style.transform = '';
    });
});

let count = 25;
let x = Array(count).fill(0),
    y = Array(count).fill(0),
    xvel = Array(count).fill(0),
    yvel = Array(count).fill(0);
let repel = 50/count;
let attract = 0.9;

function setup() {
  createCanvas(windowWidth, windowHeight);
  for(let i=0; i<count; i++){
    x[i] = (i+1)*(width/(count+1));
    y[i] = (i+1)*(height/(count+1));
    xvel[i] = 0;
    yvel[i] = 0;
  }
}

function draw() {
  background(0,50);
  for(let i=0; i<count; i++){
    for(let j=0; j<count; j++){
      if(i!=j){
        let xdif = x[i]-x[j];
        let ydif = y[i]-y[j];
        let dist2 = (xdif*xdif)+(ydif*ydif);
        xvel[i] += repel*xdif/dist2;
        yvel[i] += repel*ydif/dist2;
      }
    }
    let xdif = x[i]-mouseX;
    let ydif = y[i]-mouseY;
    let dist2 = Math.sqrt((xdif*xdif)+(ydif*ydif));
    xvel[i] -= attract*xdif/dist2;
    yvel[i] -= attract*ydif/dist2;
    xvel[i] *= 0.95;
    yvel[i] *= 0.95;
    x[i] += xvel[i];
    y[i] += yvel[i];
    fill(255,0,0);
    ellipse(x[i],y[i],15,15);
  }

}