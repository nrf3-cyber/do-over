//variables used
let lawnmowerSound; // sound of the lawnmower
let frontlawnImg; // image of my front lawn
let bicycleSound; // sound of the bike bell
let fft;
let spectrum;

//load the downloaded files
function preload() {
  //preloading the lawnmower sound
  lawnmowerSound = loadSound("assets/lawnmover.mp3");
  //preloading the bike bell sound
  bicycleSound = loadSound("assets/sfx-bicycle-bell.mp3");
  //preloading the image
  frontlawnImg = loadImage("assets/house.png");
}

function setup() {
  createCanvas(windowWidth, 600); // outlies space for entire piece
  //initialize FFT library
  fft = new p5.FFT();
  //lawnmowersound
  lawnmowerSound.loop(); //repeats the sound
  lawnmowerSound.amp(1); // volume set to 100%
  //bicyclesound
  bicycleSound.amp(1); // volume set to 100%
  stroke(255);
  noFill();
}

function draw() {
  background(130);
  //insert the image of the front lawn
  image(frontlawnImg, 0, 0, 600, height);

  //function to draw the bass/main energy in the foreground
  drawBass();
  drawTreble();
  drawMid();
  drawlowMid();
  drawhighMid();
  // call the fft transformation values into a variable called spectrum
  spectrum = fft.analyze();

  //human text
  fill("white");
  stroke("white");
  textSize(30);
  text("What Humans Think Of:", 0, 590);

  //machine text
  fill("white");
  stroke("white");
  textSize(30);
  text("What Machines Think Of:", 605, 590);

  //lawn mower
  textSize(50);
  noStroke();
  text("🚜", 450, 360);

  //bike
  textSize(75);
  noStroke();
  text("🚲", 300, 415);
}

//establishing the bass
function drawBass() {
  push();
  let bass = fft.getEnergy("bass");
  fill(bass, 30, 30);
  rect(600, 0, 75, bass);
  pop();
}

//establishing the treble
function drawTreble() {
  push();
  let treble = fft.getEnergy("treble");
  fill(treble, 30, 30);
  rect(900, 0, 75, treble);
  pop();
}

//establishing the mid
function drawMid() {
  push();
  let mid = fft.getEnergy("mid");
  fill(mid, 30, 30);
  rect(750, 0, 75, mid);
  pop();
}

//establishing the lowmid
function drawlowMid() {
  push();
  let lowMid = fft.getEnergy("lowMid");
  fill(lowMid, 30, 30);
  rect(675, 0, 75, lowMid);
  pop();
}

//establishing the highmid
function drawhighMid() {
  push();
  let highMid = fft.getEnergy("highMid");
  fill(highMid, 30, 30);
  rect(825, 0, 75, highMid);
  pop();
}

// adding in a tangible function for the user
function keyPressed() {
  if (lawnmowerSound.isPlaying()) {
    lawnmowerSound.stop(); //stops audio and starts it from beginning
  } else {
    lawnmowerSound.loop(); //starts audio again
  }
}

//adding in a mousepressed function
function mousePressed() {
  if (bicycleSound.isPlaying()) {
    bicycleSound.stop(); //stops audio and starts from beginning
  } else {
    bicycleSound.play(); //plays it, doesn't repeat
  }
}
