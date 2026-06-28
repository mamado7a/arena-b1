// ===== Constants =====
const PASSING_SCORE = 18; // 60% of 30 points
const TOTAL_QUESTIONS = 30;

// ===== Global Variables =====
let currentTest = null;
let currentTeilIndex = 0;
let userAnswers = {};
let submitted = false;

// ===== Screen Navigation =====
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    window.scrollTo(0, 0);
}

function loadTest(testNumber) {
    currentTest = testData[testNumber - 1];
    currentTeilIndex = 0;
    userAnswers = {};
    submitted = false;

    document.getElementById('testNumber').textContent = testNumber;
    
    showScreen('quizScreen');
    renderCurrentTeil();
    updateProgress();
}

function backToSelection() {
    showScreen('testSelection');
    currentTest = null;
    currentTeilIndex = 0;
    userAnswers = {};
    submitted = false;
}

function backToResults() {
    showResults();
}

function showStatistics() {
    renderStatistics();
    showScreen('statisticsScreen');
}

function showPreparation() {
    renderPreparationTests();
    showScreen('preparationScreen');
}

function renderPreparationTests() {
    const testList = document.getElementById('preparationTestList');
    testList.innerHTML = '';

    testData.forEach(test => {
        const button = document.createElement('button');
        button.className = 'preparation-test-btn';
        button.textContent = `Test ${test.testNumber}`;
        button.dataset.testNumber = test.testNumber;
        button.onclick = () => renderPreparationForTest(test.testNumber);
        testList.appendChild(button);
    });

    renderPreparationForTest(1);
}

function renderPreparationForTest(testNumber) {
    const buttons = document.querySelectorAll('.preparation-test-btn');
    buttons.forEach(button => {
        button.classList.toggle('active', parseInt(button.dataset.testNumber, 10) === testNumber);
    });

    const test = testData[testNumber - 1];
    document.getElementById('preparationActiveTest').textContent = `Test ${test.testNumber}`;

    const content = document.getElementById('preparationContent');
    content.innerHTML = '';

    test.teile.forEach(teil => {
        const teilCard = document.createElement('div');
        teilCard.className = 'preparation-teil-card';

        const title = document.createElement('h4');
        title.textContent = teil.title;
        teilCard.appendChild(title);

        const questionList = document.createElement('div');
        questionList.className = 'preparation-question-list';

        teil.questions.forEach(question => {
            const item = document.createElement('div');
            item.className = 'preparation-question-item';
            item.innerHTML = `
                <div class="preparation-question-text"><strong>${question.id}.</strong> ${question.question}</div>
                <div class="preparation-answer">Lösung: <span>${question.answer}</span></div>
            `;
            questionList.appendChild(item);
        });

        teilCard.appendChild(questionList);
        content.appendChild(teilCard);
    });
}

// ===== Render Questions =====
function renderCurrentTeil() {
    const teil = currentTest.teile[currentTeilIndex];
    document.getElementById('teileTitle').textContent = teil.title;

    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';

    teil.questions.forEach(question => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-item';
        
        // Determine available options based on question type
        let options = [];
        if (teil.teil === 1) {
            options = ['R', 'F'];
        } else if (teil.teil === 2) {
            options = ['A', 'B', 'C'];
        } else if (teil.teil === 3) {
            options = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', '0'];
        } else if (teil.teil === 4) {
            options = ['J', 'N'];
        } else if (teil.teil === 5) {
            options = ['A', 'B', 'C'];
        }

        // Create question text
        const questionText = document.createElement('div');
        questionText.innerHTML = `
            <span class="question-number">${question.id}</span>
            <span class="question-text">${question.question}</span>
        `;
        questionDiv.appendChild(questionText);

        // Create options
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options';

        options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.onclick = () => selectAnswer(question.id, option, btn);

            // Check if already selected
            if (userAnswers[question.id] === option) {
                btn.classList.add('selected');
            }

            // Check if answer should be marked as correct/wrong (after submission)
            if (submitted) {
                const isCorrect = option === question.answer;
                const isUserAnswer = userAnswers[question.id] === option;

                if (isCorrect) {
                    btn.classList.add('correct');
                } else if (isUserAnswer && option !== question.answer) {
                    btn.classList.add('wrong');
                }
            }

            optionsDiv.appendChild(btn);
        });

        questionDiv.appendChild(optionsDiv);
        container.appendChild(questionDiv);
    });

    updateNavigationButtons();
}

function selectAnswer(questionId, option, buttonElement) {
    if (submitted) return; // Prevent changing answers after submission

    // Remove selected from all options for this question
    const container = document.getElementById('questionsContainer');
    const questionItems = container.querySelectorAll('.question-item');
    
    questionItems.forEach(item => {
        const buttons = item.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            if (btn.textContent === option && item.querySelector('.question-number').textContent.trim() == questionId) {
                if (userAnswers[questionId] === option) {
                    userAnswers[questionId] = null;
                    btn.classList.remove('selected');
                } else {
                    userAnswers[questionId] = option;
                    buttons.forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                }
            }
        });
    });

    updateProgress();
}

// ===== Navigation =====
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');

    if (currentTeilIndex === 0) {
        prevBtn.disabled = true;
        prevBtn.style.opacity = '0.5';
    } else {
        prevBtn.disabled = false;
        prevBtn.style.opacity = '1';
    }

    if (currentTeilIndex === currentTest.teile.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function nextTeil() {
    if (currentTeilIndex < currentTest.teile.length - 1) {
        currentTeilIndex++;
        renderCurrentTeil();
    }
}

function previousTeil() {
    if (currentTeilIndex > 0) {
        currentTeilIndex--;
        renderCurrentTeil();
    }
}

// ===== Progress Bar =====
function updateProgress() {
    const totalQuestions = currentTest.teile.reduce((sum, teil) => sum + teil.questions.length, 0);
    const answeredQuestions = Object.keys(userAnswers).filter(key => userAnswers[key] !== null).length;
    const progress = (answeredQuestions / totalQuestions) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
}

// ===== Submit Answers =====
function submitAnswers() {
    submitted = true;
    
    // Re-render to show correct/wrong answers
    renderCurrentTeil();
    
    // Hide buttons and show results
    document.querySelector('.button-group').style.display = 'none';
    
    // Save results to localStorage
    const testResult = calculateResults();
    saveTestResult(currentTest.testNumber, testResult);
    
    // Show results after a short delay
    setTimeout(() => {
        showResults();
    }, 500);
}

// ===== Calculate Results =====
function calculateResults() {
    let correctCount = 0;
    const allQuestions = currentTest.teile.reduce((acc, teil) => [...acc, ...teil.questions], []);
    
    allQuestions.forEach(question => {
        if (userAnswers[question.id] === question.answer) {
            correctCount++;
        }
    });

    const totalCount = allQuestions.length;
    const percentage = Math.round((correctCount / totalCount) * 100);
    const isPassed = correctCount >= PASSING_SCORE;

    return {
        testNumber: currentTest.testNumber,
        score: correctCount,
        totalQuestions: totalCount,
        percentage: percentage,
        passed: isPassed,
        timestamp: new Date().toLocaleString('de-DE')
    };
}

// ===== LocalStorage Functions =====
function saveTestResult(testNumber, result) {
    let results = JSON.parse(localStorage.getItem('testResults')) || [];
    
    // Remove old result for this test if it exists
    results = results.filter(r => r.testNumber !== testNumber);
    
    // Add new result
    results.push(result);
    
    // Sort by test number
    results.sort((a, b) => a.testNumber - b.testNumber);
    
    localStorage.setItem('testResults', JSON.stringify(results));
}

function getTestResults() {
    return JSON.parse(localStorage.getItem('testResults')) || [];
}

function resetAllResults() {
    if (confirm('Sind Sie sicher, dass Sie alle Test-Ergebnisse zurücksetzen möchten? Dies kann nicht rückgängig gemacht werden.')) {
        localStorage.removeItem('testResults');
        alert('Alle Ergebnisse wurden gelöscht!');
        backToSelection();
    }
}

// ===== Results Screen =====
function showResults() {
    const testResult = calculateResults();
    document.getElementById('resultTestNumber').textContent = currentTest.testNumber;

    document.getElementById('scorePercentage').textContent = testResult.percentage + '%';
    document.getElementById('correctCount').textContent = testResult.score;
    document.getElementById('wrongCount').textContent = testResult.totalQuestions - testResult.score;
    document.getElementById('totalCount').textContent = testResult.totalQuestions;

    // Results by Teil
    const resultsDetails = document.getElementById('resultsDetails');
    resultsDetails.innerHTML = '';

    currentTest.teile.forEach(teil => {
        let teilCorrect = 0;
        teil.questions.forEach(question => {
            if (userAnswers[question.id] === question.answer) {
                teilCorrect++;
            }
        });

        const teilTotal = teil.questions.length;
        const teilPercentage = Math.round((teilCorrect / teilTotal) * 100);

        const resultItem = document.createElement('div');
        resultItem.className = 'teil-result';
        resultItem.innerHTML = `
            <span class="teil-result-name">${teil.title}</span>
            <span class="teil-result-score">${teilCorrect}/${teilTotal} (${teilPercentage}%)</span>
        `;
        resultsDetails.appendChild(resultItem);
    });

    // Update score circle color based on pass/fail
    const scoreCircle = document.querySelector('.score-circle');
    const testResult2 = calculateResults();
    if (testResult2.passed) {
        scoreCircle.style.background = 'linear-gradient(135deg, var(--success-color), #10b981)';
        document.getElementById('resultStatus').textContent = 'Bestanden';
    } else {
        scoreCircle.style.background = 'linear-gradient(135deg, var(--danger-color), #ef4444)';
        document.getElementById('resultStatus').textContent = 'Nicht bestanden';
    }

    showScreen('resultsScreen');
}

// ===== Review Answers =====
function reviewAnswers() {
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';

    const allQuestions = currentTest.teile.reduce((acc, teil) => [...acc, ...teil.questions], []);

    allQuestions.forEach(question => {
        const userAnswer = userAnswers[question.id];
        const isCorrect = userAnswer === question.answer;

        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item ' + (isCorrect ? 'correct' : 'wrong');

        reviewItem.innerHTML = `
            <div class="review-question">Frage ${question.id}: ${question.question}</div>
            <div class="review-answers">
                <div class="answer-box ${isCorrect ? '' : 'wrong'}">
                    <div class="answer-label">Ihre Antwort:</div>
                    <div class="answer-value">${userAnswer || 'Nicht beantwortet'}</div>
                </div>
                <div class="answer-box correct">
                    <div class="answer-label">Richtige Antwort:</div>
                    <div class="answer-value">${question.answer}</div>
                </div>
            </div>
            ${isCorrect ? '<p style="color: var(--success-color); margin-top: 1rem; font-weight: 600;">✓ Richtig</p>' : '<p style="color: var(--danger-color); margin-top: 1rem; font-weight: 600;">✗ Falsch</p>'}
        `;

        reviewContainer.appendChild(reviewItem);
    });

    document.getElementById('reviewTestNumber').textContent = currentTest.testNumber;
    showScreen('reviewScreen');
}

// ===== Statistics Screen =====
function renderStatistics() {
    const results = getTestResults();

    // Calculate statistics
    const testsCompleted = results.length;
    const averageScore = testsCompleted > 0 
        ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / testsCompleted)
        : 0;
    const bestScore = testsCompleted > 0
        ? Math.max(...results.map(r => r.percentage))
        : 0;
    const passedCount = results.filter(r => r.passed).length;

    // Update stat cards
    document.getElementById('testsCompletedCount').textContent = testsCompleted;
    document.getElementById('averageScore').textContent = averageScore + '%';
    document.getElementById('bestScore').textContent = bestScore + '%';
    document.getElementById('passedCount').textContent = passedCount;

    // Progress analysis
    const progressAnalysisContent = document.getElementById('progressAnalysisContent');
    progressAnalysisContent.innerHTML = '';

    if (testsCompleted === 0) {
        progressAnalysisContent.innerHTML = '<p class="progress-message improving">Noch keine Tests absolviert. Starten Sie mit Test 1!</p>';
    } else {
        // Determine progress level
        let analysisMessage = '';
        let analysisClass = '';

        if (averageScore >= 80) {
            analysisMessage = '🌟 Ausgezeichnet! Sie machen großartige Fortschritte. Halten Sie diese Leistung!';
            analysisClass = 'excellent';
        } else if (averageScore >= 70) {
            analysisMessage = '✅ Gut! Sie haben einen guten Durchschnitt erreicht. Konzentrieren Sie sich auf schwache Bereiche.';
            analysisClass = 'good';
        } else if (averageScore >= 60) {
            analysisMessage = '📈 Sie verbessern sich! Sie liegen über der Bestandesnote (60%). Weiter so!';
            analysisClass = 'improving';
        } else {
            analysisMessage = '💪 Noch etwas Arbeit erforderlich. Konzentrieren Sie sich auf Problem-Bereiche.';
            analysisClass = 'needs-work';
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `progress-message ${analysisClass}`;
        messageDiv.textContent = analysisMessage;
        progressAnalysisContent.appendChild(messageDiv);

        // Show trend
        if (results.length >= 2) {
            const lastScore = results[results.length - 1].percentage;
            const previousScore = results[results.length - 2].percentage;
            const trend = lastScore - previousScore;

            const trendDiv = document.createElement('div');
            trendDiv.style.marginTop = '1rem';
            trendDiv.style.padding = '0.8rem';
            trendDiv.style.backgroundColor = 'var(--light-bg)';
            trendDiv.style.borderRadius = '6px';

            if (trend > 0) {
                trendDiv.innerHTML = `<strong style="color: var(--success-color);">↑ Positiver Trend: +${trend}% seit dem letzten Test</strong>`;
            } else if (trend < 0) {
                trendDiv.innerHTML = `<strong style="color: var(--danger-color);">↓ Negativer Trend: ${trend}% seit dem letzten Test</strong>`;
            } else {
                trendDiv.innerHTML = `<strong style="color: var(--text-light);">→ Gleiche Leistung wie beim letzten Test</strong>`;
            }
            progressAnalysisContent.appendChild(trendDiv);
        }
    }

    // Test history
    const testHistoryContent = document.getElementById('testHistoryContent');
    testHistoryContent.innerHTML = '';

    if (results.length === 0) {
        testHistoryContent.innerHTML = '<div class="history-empty">Keine Tests absolviert</div>';
    } else {
        results.reverse().forEach(result => {
            const historyItem = document.createElement('div');
            historyItem.className = `history-item ${result.passed ? 'passed' : 'failed'}`;

            const badgeClass = result.passed ? 'passed' : 'failed';
            const badgeText = result.passed ? 'BESTANDEN' : 'NICHT BESTANDEN';

            historyItem.innerHTML = `
                <div class="history-item-info">
                    <div class="history-item-test">Test ${result.testNumber}</div>
                    <div class="history-item-date">${result.timestamp}</div>
                </div>
                <div class="history-item-score ${badgeClass}">${result.score}/${result.totalQuestions} (${result.percentage}%)</div>
                <div class="history-item-badge ${badgeClass}">${badgeText}</div>
            `;

            testHistoryContent.appendChild(historyItem);
        });
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    showScreen('testSelection');
});
