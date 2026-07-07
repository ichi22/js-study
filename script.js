// 計算ボタンと、結果を表示する場所を準備する
const calcButton = document.getElementById('calcButton');
const resultText = document.getElementById('resultText');

// 計算ボタンが押されたときの処理
calcButton.addEventListener('click', function() {
    
    // 3つの入力欄から、現在入力されている数字（value）を取得する
    const wage = document.getElementById('hourlyWage').value;
    const hours = document.getElementById('dailyHours').value;
    const days = document.getElementById('workDays').value;

    // 掛け算をして給与を計算する（プログラミングでは掛け算に * を使います）
    const totalSalary = wage * hours * days;

    // 計算結果を画面の文字（textContent）として表示する
    resultText.textContent = totalSalary;
});