let ml;
let score = 0;
let baseRate = 20.00;
let currentRate = 20.00;
let lifetimeValue = 0;
let state = "WAITING";

function setup() {
  createCanvas(600, 400);
  textFont("Helvetica Neue");
  ml = new MLBridge();
  ml.onPrediction((data) => {
    if (data.regression) {
      score = constrain(Object.values(data.regression)[0], 0, 1);
    }
  });
}

function draw() {
  background(10);
  updateState();
  updateWage();
  lifetimeValue += currentRate / 3600;
  drawInterface();
}

function updateState() {
  if (score < 0.4)      state = "DISTRACTED";
  else if (score > 0.7) state = "FOCUSED";
  else                  state = "MONITORED";
}

function updateWage() {
  currentRate = baseRate * score;
  if (state === "DISTRACTED") {
    baseRate = max(baseRate - 0.002, 8);
  }
}

function drawInterface() {
  fill(255);
  textAlign(CENTER, CENTER);

  textSize(22);
  text("WORKER PERFORMANCE MONITOR", width/2, 40);

  textSize(16);
  text("Focus Score: " + nf(score, 1, 2), width/2, 100);
  text("State: " + state, width/2, 130);

  textSize(20);
  text("Current Hourly Rate:", width/2, 200);
  text("£" + nf(currentRate, 1, 2), width/2, 230);

  textSize(14);
  if (state === "DISTRACTED") {
    text("Disciplinary sent to employer, inefficiency detected.", width/2, 350);
  } else if (state === "FOCUSED") {
    text("Optimal productivity, maintain this.", width/2, 350);
  } else {
    text("Warning: behaviour under evaluation.", width/2, 350);
  }
}