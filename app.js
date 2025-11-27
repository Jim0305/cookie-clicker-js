const cookieBtn = document.getElementById('cookie');
const grandmotherBtn = document.getElementById('item-1');
const bakerBtn = document.getElementById('item-2');
const factoryBtn = document.getElementById('item-3');

const counterDisplay = document.getElementById('counter');
const cpsDisplay = document.getElementById('cps');

let cookiesPerSecond = Number(localStorage.getItem('cookiesPerSecond'));
let cookieCount = Number(localStorage.getItem('cookieCount'));

counterDisplay.innerText = cookieCount;
cpsDisplay.innerText = `${cookiesPerSecond}/S`;

cookieBtn.addEventListener('click', () => {
  cookieCount++;
  counterDisplay.innerText = cookieCount;
});

grandmotherBtn.addEventListener('click', () => {
  if (cookieCount >= 100) {
    cookieCount -= 100;
    counterDisplay.innerText = cookieCount;
    cookiesPerSecond = cookiesPerSecond + 1;
    cpsDisplay.innerText = `${cookiesPerSecond}/S`;
  } else {
    alert('You cannot afford this');
  }
});

bakerBtn.addEventListener('click', () => {
  if (cookieCount >= 500) {
    cookieCount -= 500;
    counterDisplay.innerText = cookieCount;
    cookiesPerSecond += 10;
    cpsDisplay.innerText = `${cookiesPerSecond}/S`;
  } else {
    alert('You cannot afford this');
  }
});

factoryBtn.addEventListener('click', () => {
  if (cookieCount >= 5000) {
    cookieCount -= 5000;
    counterDisplay.innerText = cookieCount;
    cookiesPerSecond += 100;
    cpsDisplay.innerText = `${cookiesPerSecond}/S`;
  } else {
    alert('You cannot afford this');
  }
});

setInterval(() => {
  cookieCount = cookieCount + cookiesPerSecond;
  counterDisplay.innerText = cookieCount;
  saveGame();
}, 1000);

function saveGame() {
  localStorage.setItem('cookieCount', cookieCount);
  localStorage.setItem('cookiePerSecond', cookiesPerSecond);
}
