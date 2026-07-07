// HTMLの中からボタンを探して準備する
const button = document.getElementById('myButton');
let count = 0;
button.addEventListener('click',function(){
    count = count + 1;
    console.log(count+'回クリックされました！');
    if(count==5){
        alert('5回達成！おめでとうございます！');
    }
});