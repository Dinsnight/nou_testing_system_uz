document.getElementById('quiz-form').addEventListener('submit', function(event) {
    event.preventDefault(); // предотвращаем отправку формы

    let totalQuestions = 20; // общее количество вопросов
    let score = 0;
    

    // Проверяем первый вопрос
    const q1 = document.querySelector('input[name="q1"]:checked');
    if (q1 && q1.value === 'correct') {score++;} 
    const q2 = document.querySelector('input[name="q2"]:checked');
    if (q2 && q2.value === 'correct') {score++;} 
    const q3 = document.querySelector('input[name="q3"]:checked');
    if (q3 && q3.value === 'correct') {score++;} 
    const q4 = document.querySelector('input[name="q4"]:checked');
    if (q4 && q4.value === 'correct') {score++;} 
    const q5 = document.querySelector('input[name="q5"]:checked');
    if (q5 && q5.value === 'correct') {score++;} 
    const q6 = document.querySelector('input[name="q6"]:checked');
    if (q6 && q6.value === 'correct') {score++;} 
    const q7 = document.querySelector('input[name="q7"]:checked');
    if (q7 && q7.value === 'correct') {score++;} 
    const q8 = document.querySelector('input[name="q8"]:checked');
    if (q8 && q8.value === 'correct') {score++;} 
    const q9 = document.querySelector('input[name="q9"]:checked');
    if (q9 && q9.value === 'correct') {score++;} 
    const q10 = document.querySelector('input[name="q10"]:checked');
    if (q10 && q10.value === 'correct') {score++;} 
    const q11 = document.querySelector('input[name="q11"]:checked');
    if (q11 && q11.value === 'correct') {score++;} 
    const q12 = document.querySelector('input[name="q12"]:checked');
    if (q12 && q12.value === 'correct') {score++;} 
    const q13 = document.querySelector('input[name="q13"]:checked');
    if (q13 && q13.value === 'correct') {score++;} 
    const q14 = document.querySelector('input[name="q14"]:checked');
    if (q14 && q14.value === 'correct') {score++;} 
    const q15 = document.querySelector('input[name="q15"]:checked');
    if (q15 && q15.value === 'correct') {score++;} 
    const q16 = document.querySelector('input[name="q16"]:checked');
    if (q16 && q16.value === 'correct') {score++;} 
    const q17 = document.querySelector('input[name="q17"]:checked');
    if (q17 && q17.value === 'correct') {score++;} 
    const q18 = document.querySelector('input[name="q18"]:checked');
    if (q18 && q18.value === 'correct') {score++;} 
    const q19 = document.querySelector('input[name="q19"]:checked');
    if (q19 && q19.value === 'correct') {score++;} 
    const q20 = document.querySelector('input[name="q20"]:checked');
    if (q20 && q20.value === 'correct') {score++;} 

    // Проверяем второй вопрос
    
   
    
   

    // Проверяем, выбраны ли все правильные ответы
    

    // Вычисляем процент
    let percentage = (score / totalQuestions) * 100;

    // Показываем результат
    document.getElementById('result').innerText = `Вы ответили правильно на ${percentage}% вопросов.`;

    // Показываем правильные ответы
    if (correctAnswers.length > 0) {
        document.getElementById('correct-answers').innerText = correctAnswers.join('\n');
    } else {
        document.getElementById('correct-answers').innerText = "Вы ответили на все вопросы правильно!";
    }

    // Показываем поле для ввода ключа
    document.getElementById('key-section').style.display = 'block';
});

// Проверка ключа
document.getElementById('submit-key').addEventListener('click', function() {
    const keyInput = document.getElementById('key-input').value;
    const correctKey = "12345"; // Задайте ваш ключ

    if (keyInput === correctKey) {
        // Сбрасываем тест и скрываем результаты
        document.getElementById('quiz-form').reset();
        document.getElementById('result').innerText = '';
        document.getElementById('correct-answers').innerText = '';
        document.getElementById('key-section').style.display = 'none';
        alert("Ключ принят! Вы можете пройти тест снова.");
    } else {
        document.getElementById('key-message').innerText = "Неверный ключ. Попробуйте снова.";
    }
});

