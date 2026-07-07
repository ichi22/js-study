// 計算ボタンと、結果を表示する場所を準備する
const calcButton = document.getElementById('calcButton');
const resultText = document.getElementById('resultText');

// 計算ボタンが押されたときの処理
calcButton.addEventListener('click', function() {
    
    // 3つの入力欄から、現在入力されている数字（value）を取得する
    const dry = document.getElementById('dryWeight').value;
    const wet = document.getElementById('wetWeight').value;

    // 掛け算をして膨潤率を計算する
    const sa = wet - dry;
    const wa = sa / dry;
    const total = wa * 100;

    // 計算結果を画面の文字（textContent）として表示する
    if(total >= 20){
        resultText.style.color='blue'
        resultText.textContent = total+"%（基準値クリア）";
    }
        else if(0 <= total > 20){
            resultText.style.color='black'
            resultText.textContent = total+"%";
        }
        else{
            alert('入力値に誤りがあります（膨潤後が乾燥時を下回っています');
        }
});