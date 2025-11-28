console.log("Hello");

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const resetbutton = document.getElementById("reset");
const startbutton = document.getElementById("start");
const betInput = document.getElementById("betInput");
const balance = document.getElementById("balance");
const profitAmount = document.getElementById("profitAmount");

let money = 100;
let bet = 0;
let profit = 0;

let squareclicks = 0;
let startboolean = false;
let mine = randomInt(1, 9);

let mineclicked = false;

let square1clicked = false;
let square2clicked = false;
let square3clicked = false;
let square4clicked = false;
let square5clicked = false;
let square6clicked = false;
let square7clicked = false;
let square8clicked = false;
let square9clicked = false;

function checkreset() {
  if (squareclicks >= 1) {
    resetbutton.style.opacity = 1;
  }
}

function add() {
  squareclicks++;
  console.log(squareclicks);
}

function start() {
  startboolean = true;
  startbutton.style.opacity = 0.5;
  mine = randomInt(1, 9);

  bet = betInput.value;
  money = money - bet;

  balance.textContent = `${money}$`;
  console.log(`Mine is at square ${mine}`);
}

function square1click() {
  if (startboolean && !mineclicked && !square1clicked) {
    if (mine === 1) {
      document.getElementById("square1").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square1").style.backgroundColor = "lime";
      console.log("this is safe");
      square1clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square2click() {
  if (startboolean && !mineclicked && !square2clicked) {
    if (mine === 2) {
      document.getElementById("square2").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square2").style.backgroundColor = "lime";
      square2clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square3click() {
  if (startboolean && !mineclicked && !square3clicked) {
    if (mine === 3) {
      document.getElementById("square3").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square3").style.backgroundColor = "lime";
      square3clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square4click() {
  if (startboolean && !mineclicked && !square4clicked) {
    if (mine === 4) {
      document.getElementById("square4").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square4").style.backgroundColor = "lime";
      square4clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square5click() {
  if (startboolean && !mineclicked && !square5clicked) {
    if (mine === 5) {
      document.getElementById("square5").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square5").style.backgroundColor = "lime";
      square5clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square6click() {
  if (startboolean && !mineclicked && !square6clicked) {
    if (mine === 6) {
      document.getElementById("square6").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square6").style.backgroundColor = "lime";
      square6clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square7click() {
  if (startboolean && !mineclicked && !square7clicked) {
    if (mine === 7) {
      document.getElementById("square7").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square7").style.backgroundColor = "lime";
      square7clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square8click() {
  if (startboolean && !mineclicked && !square8clicked) {
    if (mine === 8) {
      document.getElementById("square8").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square8").style.backgroundColor = "lime";
      square8clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function square9click() {
  if (startboolean && !mineclicked && !square9clicked) {
    if (mine === 9) {
      document.getElementById("square9").style.backgroundColor = "red";
      console.log("THis thing is the bomb");
      mineclicked = true;
      profit = 0;
    } else {
      document.getElementById("square9").style.backgroundColor = "lime";
      square9clicked = true;
      profit = profit + Number(bet) / 2;
      profitAmount.textContent = `+${profit}$`;
    }
    add();
    checkreset();
  }
}

function reset() {
  resetbutton.style.opacity = 0.5;
  startbutton.style.opacity = 1;

  if (squareclicks > 0) {
    money += profit;
    balance.textContent = `${money}$`;
  }

  for (let i = 1; i <= 9; i++) {
    document.getElementById(`square${i}`).style.backgroundColor = "rgb(26, 67, 204)";
  }
  square1clicked = false;
  square2clicked = false;
  square3clicked = false;
  square4clicked = false;
  square5clicked = false;
  square6clicked = false;
  square7clicked = false;
  square8clicked = false;
  square9clicked = false;

  squareclicks = 0;
  startboolean = false;
  mineclicked = false;
}
