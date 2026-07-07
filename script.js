const button1 = document.getElementById('plusButton');
const button2 = document.getElementById('minusButton');
const button3 = document.getElementById('resetButton');
const button4 = document.getElementById('doubleButton');

const counterText = document.getElementById('counterText');
let count = 0;
button1.addEventListener('click',function(){
    count = count + 1;
    console.log(count);
    counterText.textContent = count
    if(count > 9){
    counterText.style.color='red'
}
});
button2.addEventListener('click',function(){
    count = count - 1;
    console.log(count);
    counterText.textContent = count
    if(count < 0)
        count = 0
        counterText.textContent = count
    if(count < 10){
    counterText.style.color='black'
}
});
button3.addEventListener('click',function(){
    count = 0;
    console.log(count);
    counterText.textContent = count
    counterText.style.color = 'black'
});
if(count > 9){
    counterText.style.color='red'
}
button4.addEventListener('click',function(){
    count = count * 2;
    console.log(count);
    counterText.textContent = count
    if(count > 9){
    counterText.style.color='red'
}
});
