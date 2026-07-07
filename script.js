const button1 = document.getElementById('plusButton');
const button2 = document.getElementById('minusButton');
const button3 = document.getElementById('resetButton');

const counterText = document.getElementById('counterText');
let count = 0;
button1.addEventListener('click',function(){
    count = count + 1;
    console.log(count);
    counterText.textContent = count
    if(count > 9){
    counterText.style.color='red'
}
    if(count < 10){
    counterText.style.color='black'
}
});
button2.addEventListener('click',function(){
    count = count - 1;
    console.log(count);
    counterText.textContent = count
    if(count < 1)
        count = 0
    
});
button3.addEventListener('click',function(){
    count = 0;
    console.log(count);
    counterText.textContent = count
});
if(count > 9){
    counterText.style.color='red'
}

