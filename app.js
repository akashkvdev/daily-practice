let timer;
let timeLeft = 10;
let score = 0;
let correctAnswer = '';
let mode = '';
let memoriseTimeout;

/* BUTTONS */
$('#calcFastBtn').click(() => { mode = 'calc'; startSession(); });
$('#memoBtn').click(() => { mode = 'memo'; startSession(); });
$('#nextBtn').click(checkAnswer);
$('#cancelBtn').click(cancelTest);

$('#answer').keypress(e => {
    if (e.which === 13) checkAnswer();
});

/* SESSION */
function startSession() {
    score = 0;
    $('#score').text('Score: 0');

    $('#home').addClass('d-none');
    $('#practiceArea').removeClass('d-none');

    updateInstructions();
    prepareInput();
    startTimer();

    if (mode === 'calc') generateMathQuestion();
    if (mode === 'memo') generateMemoriseQuestion();
}

function cancelTest() {
    clearInterval(timer);
    clearTimeout(memoriseTimeout);

    $('#practiceArea').addClass('d-none');
    $('#home').removeClass('d-none');
}

/* INSTRUCTIONS */
function updateInstructions() {
    let html = '';

    if (mode === 'calc') {
        html = `
            <li>Answer using numbers only</li>
            <li>Fast calculation test</li>
            <li>Each correct = +1</li>
            <li>10 sec per question</li>
        `;
    } else {
        html = `
            <li>Memorise what you see</li>
            <li>Letters / numbers / words possible</li>
            <li>Type exactly what you saw</li>
            <li>Each correct = +1</li>
        `;
    }

    $('#instructionsList').html(html);
}

/* INPUT MODE */
function prepareInput() {
    if (mode === 'calc') {
        $('#answer').attr('type', 'number').attr('placeholder', 'Type number');
    } else {
        $('#answer').attr('type', 'text').attr('placeholder', 'Type what you saw');
    }
    $('#answer').val('').focus();
}

/* TIMER */
function startTimer() {
    clearInterval(timer);
    timeLeft = 10;
    $('#timer').text('Time: 10');

    timer = setInterval(() => {
        timeLeft--;
        $('#timer').text('Time: ' + timeLeft);

        if (timeLeft <= 0) {
            showToast('Time up ⏱️', 'warning');
            nextQuestion();
        }
    }, 1000);
}

/* QUESTIONS */
function generateMathQuestion() {
    let a = Math.floor(Math.random() * 20) + 1;
    let b = Math.floor(Math.random() * 20) + 1;
    let ops = ['+', '-', '*'];
    let op = ops[Math.floor(Math.random() * ops.length)];

    $('#question').text(`${a} ${op} ${b}`);
    correctAnswer = eval(a + op + b);
}

function generateMemoriseQuestion() {
    clearTimeout(memoriseTimeout);

    let items = ['A B C D E', '9 4 2 7 1', 'Sun Tree Book', 'K7M2Q'];
    let pick = items[Math.floor(Math.random() * items.length)];

    correctAnswer = pick.replace(/\s+/g, '');
    $('#question').text(pick);
    $('#answer').prop('disabled', true);

    memoriseTimeout = setTimeout(() => {
        $('#question').text('Type what you saw');
        $('#answer').prop('disabled', false).val('').focus();
    }, 3000);
}

/* ANSWER */
function checkAnswer() {
    let userAns = $('#answer').val().trim();
    if (userAns === '') return;

    if (mode === 'calc' && !/^-?\d+$/.test(userAns)) {
        showToast('Numbers only ⛔', 'warning');
        $('#answer').val('');
        return;
    }

    if (userAns.replace(/\s+/g, '') == correctAnswer) {
        score++;
        $('#score').text('Score: ' + score);
        showToast('Correct! +1 🔥', 'success');
    } else {
        showToast('Wrong! Focus 👀', 'danger');
    }

    nextQuestion();
}

function nextQuestion() {
    timeLeft = 10;
    prepareInput();

    if (mode === 'calc') generateMathQuestion();
    if (mode === 'memo') generateMemoriseQuestion();
}

/* TOAST */
function showToast(msg, type) {
    let toastEl = $('#toastMsg');
    toastEl
        .removeClass('text-bg-success text-bg-danger text-bg-warning')
        .addClass('text-bg-' + type);

    $('#toastText').text(msg);
    new bootstrap.Toast(toastEl[0]).show();
}
