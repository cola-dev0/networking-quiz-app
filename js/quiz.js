/**
 * Quiz engine for NetQuiz.
 * Features:
 * - Backward & forward navigation (Previous / Next / Finish Quiz)
 * - Answer persistence across navigation with neutral light-orange highlighting
 * - Inline notice before submitting if any questions are unanswered
 * - Per-question & total elapsed-time timer in HH:MM:SS format (never resets
 *   on answer change, pauses on submit, preserved when revisiting questions)
 * - Detailed post-quiz review showing user choice, correct answer, explanation,
 *   and time spent — without numerical scores or performance percentages.
 */

// Labels displayed inside the circular option badges.
const OPTION_LETTERS = ["A", "B", "C", "D"];

// How often (in ms) the visible elapsed timer refreshes.
const TIMER_TICK_MS = 250;

// Single state object tracking the active quiz session.
const quizState = {
  category: null,
  questions: [],
  currentIndex: 0,
  userAnswers: [], // Option index (0-3) or null if unanswered
  questionElapsedMs: [], // Accumulated milliseconds spent on each question
  questionStartedAt: null, // Timestamp (Date.now()) when current question opened
  timerIntervalId: null, // Active setInterval handle
};

/**
 * Formats a millisecond duration into a clean HH:MM:SS digital string.
 * Example: 155000 ms -> "00:02:35".
 */
function formatDuration(totalMs) {
  const totalSeconds = Math.floor(Math.max(0, totalMs) / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

/**
 * Adds the active elapsed segment to the current question's stored total.
 * Passing resetStart = true keeps the timer running from "now" (when moving
 * between questions); passing false pauses the active segment.
 */
function commitCurrentQuestionTime(resetStart = true) {
  if (quizState.questionStartedAt === null) {
    return;
  }

  const delta = Date.now() - quizState.questionStartedAt;
  if (delta > 0) {
    quizState.questionElapsedMs[quizState.currentIndex] =
      (quizState.questionElapsedMs[quizState.currentIndex] || 0) + delta;
  }

  quizState.questionStartedAt = resetStart ? Date.now() : null;
}

/**
 * Returns total milliseconds spent so far on the current question.
 */
function getCurrentQuestionElapsedMs() {
  const saved = quizState.questionElapsedMs[quizState.currentIndex] || 0;
  const active =
    quizState.questionStartedAt !== null
      ? Date.now() - quizState.questionStartedAt
      : 0;
  return saved + active;
}

/**
 * Returns total milliseconds spent across every question in the quiz.
 */
function getTotalQuizElapsedMs() {
  const storedTotal = quizState.questionElapsedMs.reduce(
    (sum, ms) => sum + (ms || 0),
    0
  );
  const active =
    quizState.questionStartedAt !== null
      ? Date.now() - quizState.questionStartedAt
      : 0;
  return storedTotal + active;
}

/**
 * Updates the visible elapsed timer pill for the current question.
 */
function updateTimerUI() {
  const timerEl = document.getElementById("quiz-question-timer");
  if (timerEl) {
    timerEl.textContent = formatDuration(getCurrentQuestionElapsedMs());
  }
}

/**
 * Starts (or resumes) the elapsed-time timer for the current question.
 */
function startQuestionTimer() {
  quizState.questionStartedAt = Date.now();
  updateTimerUI();

  if (quizState.timerIntervalId !== null) {
    window.clearInterval(quizState.timerIntervalId);
  }

  quizState.timerIntervalId = window.setInterval(updateTimerUI, TIMER_TICK_MS);
}

/**
 * Commits elapsed time and pauses the running timer interval.
 */
function pauseQuizTimer() {
  commitCurrentQuestionTime(false);

  if (quizState.timerIntervalId !== null) {
    window.clearInterval(quizState.timerIntervalId);
    quizState.timerIntervalId = null;
  }
}

/**
 * Counts how many questions currently have a selected answer.
 */
function getAnsweredCount() {
  return quizState.userAnswers.filter((answer) => answer !== null).length;
}

/**
 * Returns an array of 0-based indices for questions that are still unanswered.
 */
function getUnansweredIndices() {
  return quizState.userAnswers.reduce((indices, answer, index) => {
    if (answer === null) {
      indices.push(index);
    }
    return indices;
  }, []);
}

/**
 * Starts a quiz for the selected category and begins the elapsed timer.
 * Returns true if the category has questions available, or false otherwise.
 */
function startQuiz(category) {
  const questions =
    typeof QUIZ_QUESTIONS !== "undefined" ? QUIZ_QUESTIONS[category.id] : null;

  if (!Array.isArray(questions) || questions.length === 0) {
    return false;
  }

  // Clear any leftover timer before initializing a fresh session.
  pauseQuizTimer();

  quizState.category = category;
  quizState.questions = questions;
  quizState.currentIndex = 0;
  quizState.userAnswers = new Array(questions.length).fill(null);
  quizState.questionElapsedMs = new Array(questions.length).fill(0);

  setActiveView("quiz");
  renderCurrentQuestion();
  startQuestionTimer();
  window.scrollTo({ top: 0, behavior: "smooth" });
  return true;
}

/**
 * Switches which top-level view is visible inside <main>.
 * Leaving the quiz view automatically pauses the elapsed timer.
 */
function setActiveView(view) {
  const homeView = document.getElementById("home-view");
  const quizSection = document.getElementById("quiz-section");
  const resultsSection = document.getElementById("results-section");

  if (!homeView || !quizSection || !resultsSection) {
    return;
  }

  if (view !== "quiz") {
    pauseQuizTimer();
  }

  homeView.hidden = view !== "home";
  quizSection.hidden = view !== "quiz";
  resultsSection.hidden = view !== "results";
}

/**
 * Updates the question counter, "% completed" pill, horizontal progress bar,
 * and bottom answered counter based on current state.
 */
function updateProgressUI() {
  const totalQuestions = quizState.questions.length;
  const questionNumber = quizState.currentIndex + 1;
  const answeredCount = getAnsweredCount();
  const percentCompleted = Math.round((answeredCount / totalQuestions) * 100);

  const progressLabel = document.getElementById("quiz-progress-label");
  const progressPercent = document.getElementById("quiz-progress-percent");
  const progressTrack = document.getElementById("quiz-progress-track");
  const progressFill = document.getElementById("quiz-progress-fill");
  const answeredCountEl = document.getElementById("quiz-answered-count");

  if (progressLabel) {
    progressLabel.textContent = `Question ${questionNumber} of ${totalQuestions}`;
  }
  if (progressPercent) {
    progressPercent.textContent = `${percentCompleted}% completed`;
  }
  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(percentCompleted));
  }
  if (progressFill) {
    progressFill.style.width = `${percentCompleted}%`;
  }
  if (answeredCountEl) {
    answeredCountEl.textContent = `${answeredCount} of ${totalQuestions} answered`;
  }
}

/**
 * Builds the button label HTML for Next Question / Finish Quiz.
 */
function getNextButtonMarkup(isLastQuestion) {
  const label = isLastQuestion ? "Finish Quiz" : "Next question";
  return `${label} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
}

/**
 * Hides the inline unanswered-questions warning banner.
 */
function hideUnansweredWarning() {
  const warningBox = document.getElementById("quiz-submit-warning");
  if (warningBox) {
    warningBox.hidden = true;
  }
}

/**
 * Displays an inline warning listing any unanswered questions before submission.
 */
function showUnansweredWarning(unansweredIndices) {
  const warningBox = document.getElementById("quiz-submit-warning");
  const titleEl = document.getElementById("quiz-submit-warning-title");
  const textEl = document.getElementById("quiz-submit-warning-text");

  if (!warningBox || !titleEl || !textEl) {
    return;
  }

  const count = unansweredIndices.length;
  const questionNumbers = unansweredIndices.map((idx) => idx + 1).join(", ");
  const plural = count === 1 ? "question is" : "questions are";

  titleEl.textContent = `${count} ${plural} still unanswered`;
  textEl.textContent = `Unanswered: Question${count === 1 ? "" : "s"} ${questionNumbers}. You can review and answer them now, or submit the quiz as-is.`;
  warningBox.hidden = false;
}

/**
 * Renders the current question, restores any saved answer, updates timer
 * display, progress bar, and Previous / Next (Finish Quiz) buttons.
 */
function renderCurrentQuestion() {
  const currentQuestion = quizState.questions[quizState.currentIndex];
  const totalQuestions = quizState.questions.length;
  const savedSelection = quizState.userAnswers[quizState.currentIndex];

  if (!currentQuestion) {
    return;
  }

  hideUnansweredWarning();

  const categoryEl = document.getElementById("quiz-category-name");
  const questionEl = document.getElementById("quiz-question-text");
  const optionsContainer = document.getElementById("quiz-options");
  const prevBtn = document.getElementById("prev-question-btn");
  const nextBtn = document.getElementById("next-question-btn");

  if (categoryEl && quizState.category) {
    categoryEl.textContent = quizState.category.title;
  }
  if (questionEl) {
    questionEl.textContent = currentQuestion.question;
  }

  updateProgressUI();
  updateTimerUI();

  // Disable Previous on the first question.
  if (prevBtn) {
    prevBtn.disabled = quizState.currentIndex === 0;
  }

  // Replace Next Question with Finish Quiz on the final question.
  if (nextBtn) {
    const isLastQuestion = quizState.currentIndex === totalQuestions - 1;
    nextBtn.innerHTML = getNextButtonMarkup(isLastQuestion);
    nextBtn.disabled = false;
  }

  // Render four clickable answer cards, restoring any previously saved pick.
  if (optionsContainer) {
    optionsContainer.innerHTML = "";
    const fragment = document.createDocumentFragment();

    currentQuestion.options.forEach((optionText, optionIndex) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "quiz-option";
      card.dataset.optionIndex = String(optionIndex);
      card.setAttribute("aria-pressed", String(savedSelection === optionIndex));

      if (savedSelection === optionIndex) {
        card.classList.add("is-selected");
      }

      card.innerHTML = `
        <span class="quiz-option-key" aria-hidden="true">${OPTION_LETTERS[optionIndex]}</span>
        <span class="quiz-option-text"></span>
      `;
      card.querySelector(".quiz-option-text").textContent = optionText;

      card.addEventListener("click", () => handleAnswerSelection(optionIndex));
      fragment.appendChild(card);
    });

    optionsContainer.appendChild(fragment);
  }
}

/**
 * Navigates cleanly to another question index while preserving the current
 * question's accumulated elapsed time and resuming the target question's time.
 */
function navigateToQuestion(targetIndex) {
  if (
    targetIndex < 0 ||
    targetIndex >= quizState.questions.length ||
    targetIndex === quizState.currentIndex
  ) {
    return;
  }

  commitCurrentQuestionTime(true);
  quizState.currentIndex = targetIndex;
  renderCurrentQuestion();
}

/**
 * Records or changes the user's selected option for the current question.
 * Uses neutral light-orange highlighting and does NOT reset the timer.
 */
function handleAnswerSelection(selectedIndex) {
  quizState.userAnswers[quizState.currentIndex] = selectedIndex;

  const optionCards = document.querySelectorAll("#quiz-options .quiz-option");
  optionCards.forEach((card, index) => {
    const isSelected = index === selectedIndex;
    card.classList.toggle("is-selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));
  });

  updateProgressUI();

  // If the user just answered the final missing question, dismiss the warning.
  if (getUnansweredIndices().length === 0) {
    hideUnansweredWarning();
  }
}

/**
 * Moves back to the previous question (if not already on Question 1).
 */
function handlePreviousQuestion() {
  navigateToQuestion(quizState.currentIndex - 1);
}

/**
 * Moves forward to the next question, or initiates submission on the last question.
 */
function handleNextQuestion() {
  const isLastQuestion =
    quizState.currentIndex === quizState.questions.length - 1;

  if (!isLastQuestion) {
    navigateToQuestion(quizState.currentIndex + 1);
    return;
  }

  // Warn the user before submitting if any questions were skipped.
  const unanswered = getUnansweredIndices();
  if (unanswered.length > 0) {
    showUnansweredWarning(unanswered);
    return;
  }

  submitQuiz();
}

/**
 * Jumps directly to the first unanswered question from the warning banner.
 */
function goToFirstUnanswered() {
  const unanswered = getUnansweredIndices();
  if (unanswered.length > 0) {
    navigateToQuestion(unanswered[0]);
  }
}

/**
 * Finalizes the quiz, pauses the timer, and displays the completion review.
 */
function submitQuiz() {
  pauseQuizTimer();
  renderCompletionScreen();
}

/**
 * Builds the detailed Quiz Review cards shown after finishing the quiz.
 * Includes the question, user answer, status, correct answer, explanation,
 * and accumulated time spent on each question.
 */
function renderQuizReview() {
  const reviewList = document.getElementById("quiz-review-list");
  if (!reviewList) {
    return;
  }

  reviewList.innerHTML = "";
  const fragment = document.createDocumentFragment();

  quizState.questions.forEach((questionData, index) => {
    const userChoice = quizState.userAnswers[index];
    const isUnanswered = userChoice === null;
    const isCorrect = !isUnanswered && userChoice === questionData.correctIndex;
    const questionDuration = formatDuration(
      quizState.questionElapsedMs[index] || 0
    );

    let statusClass = "is-incorrect";
    let statusLabel = "Incorrect";

    if (isUnanswered) {
      statusClass = "is-unanswered";
      statusLabel = "Unanswered";
    } else if (isCorrect) {
      statusClass = "is-correct";
      statusLabel = "Correct";
    }

    const card = document.createElement("article");
    card.className = `review-card ${statusClass}`;

    // Header row: question number + time spent pill + status badge
    const header = document.createElement("div");
    header.className = "review-card-header";

    const qNum = document.createElement("span");
    qNum.className = "review-question-number";
    qNum.textContent = `Question ${index + 1}`;

    const metaWrap = document.createElement("div");
    metaWrap.className = "review-card-meta";

    const timePill = document.createElement("span");
    timePill.className = "review-time-pill";
    timePill.textContent = `Time: ${questionDuration}`;

    const badge = document.createElement("span");
    badge.className = `review-status-badge ${statusClass}`;
    badge.textContent = statusLabel;

    metaWrap.appendChild(timePill);
    metaWrap.appendChild(badge);
    header.appendChild(qNum);
    header.appendChild(metaWrap);

    // Original question text
    const questionEl = document.createElement("h4");
    questionEl.className = "review-question-text";
    questionEl.textContent = questionData.question;

    // Answer comparison rows
    const answersWrap = document.createElement("div");
    answersWrap.className = "review-answers";

    const userRow = document.createElement("div");
    userRow.className = `review-answer-row ${statusClass}`;

    const userLabel = document.createElement("span");
    userLabel.className = "review-answer-label";
    userLabel.textContent = "Your answer";

    const userValue = document.createElement("span");
    userValue.className = "review-answer-value";
    userValue.textContent = isUnanswered
      ? "No answer selected"
      : `${OPTION_LETTERS[userChoice]}. ${questionData.options[userChoice]}`;

    userRow.appendChild(userLabel);
    userRow.appendChild(userValue);
    answersWrap.appendChild(userRow);

    const correctRow = document.createElement("div");
    correctRow.className = "review-answer-row is-correct";

    const correctLabel = document.createElement("span");
    correctLabel.className = "review-answer-label";
    correctLabel.textContent = "Correct answer";

    const correctValue = document.createElement("span");
    correctValue.className = "review-answer-value";
    correctValue.textContent = `${OPTION_LETTERS[questionData.correctIndex]}. ${
      questionData.options[questionData.correctIndex]
    }`;

    correctRow.appendChild(correctLabel);
    correctRow.appendChild(correctValue);
    answersWrap.appendChild(correctRow);

    // Clear educational explanation
    const explanationBox = document.createElement("div");
    explanationBox.className = "review-explanation";

    const expTitle = document.createElement("span");
    expTitle.className = "review-explanation-label";
    expTitle.textContent = "Explanation";

    const expText = document.createElement("p");
    expText.className = "review-explanation-text";
    expText.textContent = questionData.explanation;

    explanationBox.appendChild(expTitle);
    explanationBox.appendChild(expText);

    card.appendChild(header);
    card.appendChild(questionEl);
    card.appendChild(answersWrap);
    card.appendChild(explanationBox);

    fragment.appendChild(card);
  });

  reviewList.appendChild(fragment);
}

/**
 * Displays the completion screen (progress completion + total duration,
 * no numerical scores or performance percentages) and renders Quiz Review.
 */
function renderCompletionScreen() {
  const totalQuestions = quizState.questions.length;
  const answeredCount = getAnsweredCount();
  const percentCompleted = Math.round((answeredCount / totalQuestions) * 100);
  const totalDurationText = formatDuration(getTotalQuizElapsedMs());
  const categoryTitle = quizState.category ? quizState.category.title : "Quiz";

  const categoryEl = document.getElementById("results-category");
  const titleEl = document.getElementById("results-title");
  const messageEl = document.getElementById("results-message");
  const progressLabelEl = document.getElementById("results-progress-label");
  const progressPercentEl = document.getElementById("results-progress-percent");
  const progressFill = document.getElementById("results-progress-fill");
  const totalDurationEl = document.getElementById("results-total-duration");

  if (categoryEl) {
    categoryEl.textContent = categoryTitle;
  }
  if (titleEl) {
    titleEl.textContent = "Quiz Completed!";
  }
  if (messageEl) {
    messageEl.textContent =
      answeredCount < totalQuestions
        ? `You reached the end of ${categoryTitle}. Any skipped questions are marked as unanswered in the review below.`
        : `Nice work completing all questions in ${categoryTitle}. Scroll down to review every answer and read the explanations.`;
  }
  if (progressLabelEl) {
    progressLabelEl.textContent = `${answeredCount} of ${totalQuestions} answered`;
  }
  if (progressPercentEl) {
    progressPercentEl.textContent = `${percentCompleted}% completed`;
  }
  if (totalDurationEl) {
    totalDurationEl.textContent = totalDurationText;
  }

  renderQuizReview();
  setActiveView("results");

  if (progressFill) {
    progressFill.style.width = "0%";
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        progressFill.style.width = `${percentCompleted}%`;
      });
    });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Restarts the currently selected category from Question 1 with a fresh timer.
 */
function restartQuiz() {
  if (!quizState.category) {
    return;
  }
  startQuiz(quizState.category);
}

/**
 * Returns from the quiz or completion screen back to the categories section.
 */
function returnToCategories() {
  setActiveView("home");
  const categoriesSection = document.getElementById("categories");
  if (categoriesSection) {
    categoriesSection.scrollIntoView({ behavior: "smooth" });
  }
}

/**
 * Connects click handlers to all static quiz and completion controls.
 */
function initQuizEngine() {
  const prevBtn = document.getElementById("prev-question-btn");
  const nextBtn = document.getElementById("next-question-btn");
  const goUnansweredBtn = document.getElementById("go-unanswered-btn");
  const confirmSubmitBtn = document.getElementById("confirm-submit-btn");
  const restartBtn = document.getElementById("restart-quiz-btn");
  const restartBottomBtn = document.getElementById("restart-quiz-bottom-btn");
  const returnCategoriesBtn = document.getElementById("return-categories-btn");
  const returnCategoriesBottomBtn = document.getElementById(
    "return-categories-bottom-btn"
  );
  const backBtn = document.getElementById("quiz-back-btn");

  if (prevBtn) {
    prevBtn.addEventListener("click", handlePreviousQuestion);
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", handleNextQuestion);
  }
  if (goUnansweredBtn) {
    goUnansweredBtn.addEventListener("click", goToFirstUnanswered);
  }
  if (confirmSubmitBtn) {
    confirmSubmitBtn.addEventListener("click", submitQuiz);
  }
  if (restartBtn) {
    restartBtn.addEventListener("click", restartQuiz);
  }
  if (restartBottomBtn) {
    restartBottomBtn.addEventListener("click", restartQuiz);
  }
  if (returnCategoriesBtn) {
    returnCategoriesBtn.addEventListener("click", returnToCategories);
  }
  if (returnCategoriesBottomBtn) {
    returnCategoriesBottomBtn.addEventListener("click", returnToCategories);
  }
  if (backBtn) {
    backBtn.addEventListener("click", returnToCategories);
  }
}

document.addEventListener("DOMContentLoaded", initQuizEngine);
