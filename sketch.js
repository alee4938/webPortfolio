let lod = 16;
let countdowntime = 10;
let countdown = countdowntime;
let sequence = 0;
const flash = document.getElementById("flashing");
let text = ["MAY", "THY", "BLOOD", "CLEANSE", "THE", "LAND"];
let timings = [8, 8, 16, 8, 8, 16];
let textTimer = 0;
let textIndex = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  stroke(255);
  angleMode(DEGREES);
}

function draw() {
  if(sequence > 0){
    if(sequence < 60){
      translate(windowWidth/2, windowHeight/2);
      recurse(lod,random(360));
      if(sequence % 2 ==0){
        background(0,15*(120/(countdowntime+20)));
      }
      if(lod * 3 > 60 - sequence){
        lod--;
      }
    }else{
      background(0);
      if(textTimer == 0){
        if(textIndex >= text.length){
          window.location.href = "home/index.html";
        }else{
          flash.innerText = text[textIndex];
          textTimer = timings[textIndex];
          textIndex++;
        }
      }
      textTimer--;
    }
    const x = Math.random() * 16 - 8;
    const y = Math.random() * 16 - 8;
    flash.style.transform = `translate(${x}px, ${y}px)`;
    sequence++;
  }else{
      if(countdown % 2 ==0){
        background(0,15*(120/(countdowntime+20)));
      }
      if(countdown == 0){
        stroke(255);
        countdowntime = Math.ceil(Math.sqrt((((mouseX/windowWidth)-0.5)*2)**2 + ((((mouseY/windowHeight)-0.5)*2)**2))*70);
        if(countdowntime == 1){
          sequence = 1;
        }
        countdown = countdowntime;
        translate(windowWidth/2, windowHeight/2);
        recurse(lod,random(360));
      }else{
        countdown--;
      }
  }
}

function mouseClicked(){
  translate(mouseX,mouseY);
  recurse(lod,random(360));
}

function recurse(detail,rot){
  if(detail>0){
    push();
    rotate(rot);
    strokeWeight(detail/2);
    let step = 100*(detail/lod+0.1);
    line(0,0,step,0);
    translate(step,0);
    if(random([true,true,true,false])){
      recurse(detail-random([1,2]),random(150)*detail/lod);
    }
    if(random([true,true,true,false])){
      recurse(detail-random([1,2]),-1*random(150)*detail/lod);
    }
    pop();
  }
}