// HTMLの中からボタンを探して準備する
const button = document.getElementById('myButton');
const counterText = document.getElementById('counterText');
let count = 0;
button.addEventListener('click',function(){
    count = count + 1;
    console.log(count+'回クリックされました！');
    counterText.textContent = count + '回クリックされました'
    if(count==10){
        counterText.style.color='red';
    counterText.textContent = '10回達成！おめでとうございます！';
    }
});