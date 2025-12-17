import getRandomColor from './utils.js';
export default function initApp() {
  console.log('Hello world');
  const btn = document.createElement('button');
  btn.textContent = 'Изменить цвет страницы';
  btn.onclick = () => document.body.style.backgroundColor = getRandomColor();
  document.body.appendChild(btn);
}
