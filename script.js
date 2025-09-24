let a, b, c, correctAnswer;

function generateEquation() {
    a = Math.floor(Math.random() * 9) + 1; // 1-9
    b = Math.floor(Math.random() * 20) - 10; // -10 a 9
    let x = Math.floor(Math.random() * 10) + 1; // 1-10
    c = a * x + b;
    correctAnswer = x;
    document.getElementById('equation').textContent = `${a}x + ${b} = ${c}`;
    document.getElementById('result').textContent = '';
    document.getElementById('answerInput').value = '';
}

function checkAnswer() {
    const userAnswer = parseFloat(document.getElementById('answerInput').value);
    const resultElement = document.getElementById('result');
    if (userAnswer === correctAnswer) {
        resultElement.textContent = 'Correto! 🎉';
        resultElement.style.color = 'green';
    } else {
        resultElement.textContent = `Errado. A resposta correta era ${correctAnswer}.`;
        resultElement.style.color = 'red';
    }
}

// Gera a primeira equação quando a página carrega
window.onload = generateEquation;