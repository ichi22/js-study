// HTMLの中からボタンを探して準備する
const button1 = document.getElementById('plusButton');
const button2 = document.getElementById('minusButton');
const button3 = document.getElementById('resetButton');

const counterText = document.getElementById('counterText');
let count = 0;
button1.addEventListener('click',function(){
    count = count + 1;
    console.log(count);
    counterText.textContent = count
});
button2.addEventListener('click',function(){
    count = count - 1;
    console.log(count);
    counterText.textContent = count
});
button3.addEventListener('click',function(){
    count = 0;
    console.log(count);
    counterText.textContent = count
});