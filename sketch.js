// fireworks or raindrops
//create (double) nofill circles, changes color, scale to larger
//day2: add mouse click = spawn position, add more circles
//day3: spawn in random position on screen
//day4: For Loop to draw multiple balls every frame. Use the i variable to offset them a little so they are not drawn on top of each other.


let xPos;
let yPos;
let size;
let maxSize;

let r;
let g;
let b;
let alpha = 255;

let scaleSpeed;
let alphaFadeSpeed = 2;

function setup() {
  //canvas
  createCanvas(windowWidth, windowHeight);
  background(255);

  //circleColor
  noFill();
  r = random(255);
  g = random(255);
  b = random(255);

  //circleValue
  xPos = random(width);
  yPos = random(height);
  size = random(10, 50);
  maxSize = random(60, Math.max(width, height));

  //speed & value
  scaleSpeed = random(3);

}


function draw() {
  //try comment out this line! :D
  //background(255); 
  stroke(r, g, b, alpha);
  circle(xPos, yPos, size);

  size += scaleSpeed;
  alpha -= alphaFadeSpeed;

  if (size > maxSize || alpha <= 0) {
    //regenerate color, reset transparency
    r = random(255);
    g = random(255);
    b = random(255);
    alpha = 255;

    //regenerate position & size
    xPos = random(width);
    yPos = random(height);
    size = random(10, 50);
    maxSize = random(60, Math.max(width, height));

    //regenerate speed & value
    scaleSpeed = random(3);
  }
}

function mousePressed() {
  r = random(255);
  g = random(255);
  b = random(255);
  alpha = 255;

  xPos = mouseX;
  yPos = mouseY;

  size = random(10, 50);
  maxSize = random(60, Math.max(width, height));
  scaleSpeed = random(3);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(255); // Resize may clear the background, fill it back with white
}






