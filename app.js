(() => {
  "use strict";

  const BATCH_SIZE = 5;
  const LETTERS = ["A", "B", "C", "D"];
  const questions = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

  const modeDefinitions = {
    all: { label: "Wszystko", category: null },
    navigation: { label: "Nawigacja i astronawigacja", category: "Nawigacja i astronawigacja" },
    stability: { label: "Budowa i stateczność statku", category: "Budowa i stateczność statku" },
    documents: { label: "Dokumenty, konwencje i inspekcje", category: "Dokumenty, konwencje i inspekcje" },
    colreg: { label: "COLREG - prawidła drogi", category: "COLREG - prawidła drogi" }
  };

  const statusPanel = document.querySelector("#status-panel");
  const modeStatus = document.querySelector("#mode-status");
  const modeSelection = document.querySelector("#mode-selection");
  const modeButtons = document.querySelectorAll("[data-mode]");
  const customPanel = document.querySelector("#custom-panel");
  const customCategoryList = document.querySelector("#custom-category-list");
  const customCount = document.querySelector("#custom-count");
  const customNotice = document.querySelector("#custom-notice");
  const customSelectAllButton = document.querySelector("#custom-select-all");
  const customClearButton = document.querySelector("#custom-clear");
  const startCustomButton = document.querySelector("#start-custom");
  const quizPanel = document.querySelector("#quiz-panel");
  const form = document.querySelector("#quiz-form");
  const questionList = document.querySelector("#question-list");
  const checkButton = document.querySelector("#check-button");
  const clearButton = document.querySelector("#clear-button");
  const nextButton = document.querySelector("#next-button");
  const restartButton = document.querySelector("#restart-button");
  const changeModeButton = document.querySelector("#change-mode-button");
  const notice = document.querySelector("#notice");
  const batchStatus = document.querySelector("#batch-status");
  const poolStatus = document.querySelector("#pool-status");
  const scoreStatus = document.querySelector("#score-status");
  const progress = document.querySelector("#quiz-progress");

  const state = {
    pool: [],
    modeLabel: "",
    order: [],
    currentBatch: [],
    attempts: [],
    score: 0,
    checked: false
  };

  function shuffle(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function makeLabeledParagraph(label, text) {
    const paragraph = document.createElement("p");
    paragraph.append(
      makeElement("strong", "", `${label}: `),
      document.createTextNode(text)
    );
    return paragraph;
  }

  function formatQuestionCount(count) {
    if (count === 1) return "1 pytanie";
    const lastTwoDigits = count % 100;
    const lastDigit = count % 10;
    if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
      return `${count} pytania`;
    }
    return `${count} pytań`;
  }

  function formatCategoryCount(count) {
    if (count === 1) return "1 kategorię";
    if (count >= 2 && count <= 4) return `${count} kategorie`;
    return `${count} kategorii`;
  }

  function getModeQuestions(modeKey) {
    const definition = modeDefinitions[modeKey];
    if (!definition) return [];
    if (!definition.category) return [...questions];
    return questions.filter((question) => question.category === definition.category);
  }

  function prepareQuestion(question) {
    const options = question.choices.map((text, index) => ({
      text,
      correct: index === question.answer
    }));

    return {
      ...question,
      options: shuffle(options)
    };
  }

  function setNotice(message = "") {
    notice.textContent = message;
    notice.hidden = !message;
  }

  function setCustomNotice(message = "") {
    customNotice.textContent = message;
    customNotice.hidden = !message;
  }

  function updateStatus() {
    const total = state.pool.length;
    const totalBatches = Math.ceil(total / BATCH_SIZE);
    const completed = state.attempts.length;
    const batchNumber = Math.min(
      state.checked && completed > 0
        ? Math.ceil(completed / BATCH_SIZE)
        : Math.floor(completed / BATCH_SIZE) + 1,
      totalBatches
    );

    batchStatus.textContent = `${batchNumber} / ${totalBatches}`;
    poolStatus.textContent = `${completed} / ${total}`;
    scoreStatus.textContent = `${state.score} / ${completed}`;
    progress.max = total;
    progress.value = completed;
    progress.textContent = `${completed} z ${total}`;
  }

  function renderOption(item, option, optionIndex, questionIndex) {
    const label = makeElement("label", "option");
    label.dataset.optionIndex = String(optionIndex);

    const input = document.createElement("input");
    input.type = "radio";
    input.name = `question-${item.id}`;
    input.value = String(optionIndex);
    input.id = `q-${questionIndex}-option-${optionIndex}`;

    const letter = makeElement("span", "option-letter", LETTERS[optionIndex]);
    letter.setAttribute("aria-hidden", "true");
    const text = makeElement("span", "option-text", option.text);

    label.append(input, letter, text);
    return label;
  }

  function renderBatch() {
    state.checked = false;
    setNotice();
    questionList.replaceChildren();

    const start = state.attempts.length;
    state.currentBatch = state.order
      .slice(start, start + BATCH_SIZE)
      .map(prepareQuestion);

    state.currentBatch.forEach((item, index) => {
      const fieldset = makeElement("fieldset", "question");
      fieldset.dataset.questionId = String(item.id);

      const legend = makeElement(
        "legend",
        "",
        `Pytanie ${start + index + 1} z ${state.pool.length}`
      );
      const meta = makeElement("p", "question-meta", item.category);
      const prompt = makeElement("p", "question-text", item.question);
      const options = makeElement("div", "options");

      item.options.forEach((option, optionIndex) => {
        options.append(renderOption(item, option, optionIndex, start + index));
      });

      fieldset.append(legend, meta, prompt, options);
      questionList.append(fieldset);
    });

    checkButton.hidden = false;
    clearButton.hidden = false;
    clearButton.disabled = false;
    nextButton.hidden = true;
    restartButton.hidden = true;
    updateStatus();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function findSelection(item) {
    const selected = form.querySelector(`input[name="question-${item.id}"]:checked`);
    return selected ? Number(selected.value) : null;
  }

  function validateBatch() {
    let firstMissing = null;

    state.currentBatch.forEach((item) => {
      const fieldset = form.querySelector(`[data-question-id="${item.id}"]`);
      const missing = findSelection(item) === null;
      fieldset.classList.toggle("is-missing", missing);
      if (missing && !firstMissing) firstMissing = fieldset;
    });

    if (firstMissing) {
      setNotice("Zaznacz odpowiedź przy każdym pytaniu w tej partii.");
      firstMissing.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }

    setNotice();
    return true;
  }

  function markQuestion(item) {
    const fieldset = form.querySelector(`[data-question-id="${item.id}"]`);
    const selectedIndex = findSelection(item);
    const correctIndex = item.options.findIndex((option) => option.correct);
    const isCorrect = selectedIndex === correctIndex;

    fieldset.querySelectorAll("input").forEach((input) => {
      input.disabled = true;
    });

    fieldset.querySelectorAll(".option").forEach((label, optionIndex) => {
      if (optionIndex === correctIndex) {
        label.classList.add("is-correct");
        label.append(makeElement("span", "option-marker", "DOBRA"));
      } else if (optionIndex === selectedIndex) {
        label.classList.add("is-wrong-selected");
        label.append(makeElement("span", "option-marker", "BŁĘDNA"));
      }
    });

    fieldset.append(
      makeElement(
        "p",
        "question-result",
        isCorrect ? "Odpowiedź prawidłowa" : "Odpowiedź nieprawidłowa"
      )
    );

    const attempt = {
      id: item.id,
      title: item.title,
      category: item.category,
      question: item.question,
      selectedAnswer: item.options[selectedIndex].text,
      correctAnswer: item.options[correctIndex].text,
      explanation: item.explanation,
      correct: isCorrect
    };

    state.attempts.push(attempt);
    if (isCorrect) state.score += 1;
    return attempt;
  }

  function renderMistakeReview(mistakes, heading) {
    const review = makeElement("section", "mistake-review");
    review.append(makeElement("h3", "", heading));

    mistakes.forEach((attempt) => {
      const item = makeElement("article", "mistake-item");
      item.append(
        makeElement("h4", "", attempt.title),
        makeLabeledParagraph("Pytanie", attempt.question),
        makeLabeledParagraph("Twoja odpowiedź", attempt.selectedAnswer),
        makeLabeledParagraph("Poprawna odpowiedź", attempt.correctAnswer),
        makeLabeledParagraph("Wyjaśnienie", attempt.explanation)
      );
      review.append(item);
    });

    return review;
  }

  function checkBatch(event) {
    event.preventDefault();
    if (state.checked || !validateBatch()) return;

    state.checked = true;
    const batchAttempts = state.currentBatch.map(markQuestion);
    const batchPoints = batchAttempts.filter((attempt) => attempt.correct).length;
    const mistakes = batchAttempts.filter((attempt) => !attempt.correct);

    const result = makeElement("section", "batch-result");
    result.setAttribute("aria-live", "polite");
    result.append(
      makeElement("h2", "", `Wynik partii: ${batchPoints} / ${state.currentBatch.length}`),
      makeElement("p", "", `Łącznie: ${state.score} / ${state.attempts.length}`)
    );
    if (mistakes.length === 0) {
      result.append(makeElement("p", "", "Wszystkie odpowiedzi w tej partii są prawidłowe."));
    }
    questionList.append(result);

    if (mistakes.length > 0) {
      questionList.append(renderMistakeReview(mistakes, "Wyjaśnienia błędnych odpowiedzi"));
    }

    checkButton.hidden = true;
    clearButton.hidden = true;
    nextButton.hidden = false;
    nextButton.textContent =
      state.attempts.length >= state.pool.length
        ? "Zobacz podsumowanie"
        : "Następne pytania";
    updateStatus();
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function categoryAssessment(percent) {
    if (percent >= 90) return "bardzo dobrze";
    if (percent >= 75) return "dobrze";
    if (percent >= 50) return "jeszcze powtórz";
    return "do powtórki";
  }

  function renderSummary() {
    state.checked = true;
    setNotice();
    questionList.replaceChildren();

    const summary = makeElement("section", "summary");
    summary.append(makeElement("h2", "", "Podsumowanie wybranego zakresu"));

    const percent = Math.round((state.score / state.pool.length) * 100);
    summary.append(
      makeElement(
        "output",
        "final-score",
        `Wynik: ${state.score} / ${state.pool.length} (${percent}%)`
      )
    );

    const table = makeElement("table", "summary-table");
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["Obszar", "Wynik", "Ocena"].forEach((text) => {
      headRow.append(makeElement("th", "", text));
    });
    thead.append(headRow);

    const tbody = document.createElement("tbody");
    const categories = [...new Set(state.pool.map((question) => question.category))];

    categories.forEach((category) => {
      const attempts = state.attempts.filter((attempt) => attempt.category === category);
      const correct = attempts.filter((attempt) => attempt.correct).length;
      const categoryPercent = Math.round((correct / attempts.length) * 100);
      const row = document.createElement("tr");
      row.append(
        makeElement("td", "", category),
        makeElement("td", "", `${correct} / ${attempts.length}`),
        makeElement("td", "", categoryAssessment(categoryPercent))
      );
      tbody.append(row);
    });

    table.append(thead, tbody);
    summary.append(table);

    const mistakes = state.attempts.filter((attempt) => !attempt.correct);
    if (mistakes.length === 0) {
      summary.append(
        makeElement("h3", "", "Tematy do powtórki"),
        makeElement("p", "", "Brak błędnych odpowiedzi.")
      );
    } else {
      summary.append(renderMistakeReview(mistakes, "Błędne odpowiedzi i wyjaśnienia"));
    }

    questionList.append(summary);

    checkButton.hidden = true;
    clearButton.hidden = true;
    nextButton.hidden = true;
    restartButton.hidden = false;
    const totalBatches = Math.ceil(state.pool.length / BATCH_SIZE);
    batchStatus.textContent = `${totalBatches} / ${totalBatches}`;
    poolStatus.textContent = `${state.pool.length} / ${state.pool.length}`;
    scoreStatus.textContent = `${state.score} / ${state.pool.length}`;
    progress.value = state.pool.length;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextBatch() {
    if (state.attempts.length >= state.pool.length) {
      renderSummary();
      return;
    }
    renderBatch();
  }

  function clearBatch() {
    if (state.checked) return;
    form.reset();
    form.querySelectorAll(".question").forEach((fieldset) => {
      fieldset.classList.remove("is-missing");
    });
    setNotice();
  }

  function startNewRun() {
    state.order = shuffle(state.pool);
    state.currentBatch = [];
    state.attempts = [];
    state.score = 0;
    state.checked = false;
    renderBatch();
  }

  function startPool(pool, label) {
    if (pool.length === 0) return;
    state.pool = [...pool];
    state.modeLabel = label;
    modeStatus.textContent = `${label}, ${formatQuestionCount(pool.length)}`;
    modeSelection.hidden = true;
    quizPanel.hidden = false;
    statusPanel.hidden = false;
    startNewRun();
  }

  function showModeSelection() {
    form.reset();
    questionList.replaceChildren();
    setNotice();
    modeSelection.hidden = false;
    quizPanel.hidden = true;
    statusPanel.hidden = true;
    customPanel.hidden = true;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderModeCounts() {
    Object.keys(modeDefinitions).forEach((modeKey) => {
      const countElement = document.querySelector(`[data-mode-count="${modeKey}"]`);
      countElement.textContent = formatQuestionCount(getModeQuestions(modeKey).length);
    });
  }

  function renderCustomCategories() {
    const fragment = document.createDocumentFragment();

    Object.entries(modeDefinitions)
      .filter(([modeKey]) => modeKey !== "all")
      .forEach(([modeKey, definition]) => {
        const row = document.createElement("tr");

        const selectionCell = document.createElement("td");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "custom-checkbox";
        checkbox.value = modeKey;
        checkbox.id = `custom-category-${modeKey}`;
        checkbox.setAttribute("aria-label", `Wybierz kategorię: ${definition.label}`);
        selectionCell.append(checkbox);

        const categoryCell = makeElement("td", "", definition.label);
        const countCell = makeElement(
          "td",
          "",
          formatQuestionCount(getModeQuestions(modeKey).length)
        );

        row.append(selectionCell, categoryCell, countCell);
        fragment.append(row);
      });

    customCategoryList.replaceChildren(fragment);
  }

  function getCustomCheckboxes() {
    return [...customCategoryList.querySelectorAll(".custom-checkbox")];
  }

  function getSelectedCustomQuestions() {
    const selectedModes = new Set(
      getCustomCheckboxes()
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value)
    );
    const selectedCategories = new Set(
      [...selectedModes].map((modeKey) => modeDefinitions[modeKey].category)
    );
    return questions.filter((question) => selectedCategories.has(question.category));
  }

  function updateCustomSelection() {
    const selectedCategoryCount = getCustomCheckboxes().filter(
      (checkbox) => checkbox.checked
    ).length;
    const selectedQuestionCount = getSelectedCustomQuestions().length;
    customCount.textContent = `Wybrano ${formatCategoryCount(
      selectedCategoryCount
    )}, ${formatQuestionCount(selectedQuestionCount)}.`;
    startCustomButton.disabled = selectedCategoryCount === 0;
    if (selectedCategoryCount > 0) setCustomNotice();
  }

  function showCustomPanel() {
    setCustomNotice();
    customPanel.hidden = false;
    updateCustomSelection();
    customPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startCustomPool() {
    const selectedQuestions = getSelectedCustomQuestions();
    if (selectedQuestions.length === 0) {
      setCustomNotice("Zaznacz co najmniej jedną kategorię.");
      return;
    }
    startPool(selectedQuestions, "Custom");
  }

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const modeKey = button.dataset.mode;
      if (modeKey === "custom") {
        showCustomPanel();
        return;
      }
      const definition = modeDefinitions[modeKey];
      startPool(getModeQuestions(modeKey), definition.label);
    });
  });

  customCategoryList.addEventListener("change", updateCustomSelection);
  customSelectAllButton.addEventListener("click", () => {
    getCustomCheckboxes().forEach((checkbox) => {
      checkbox.checked = true;
    });
    updateCustomSelection();
  });
  customClearButton.addEventListener("click", () => {
    getCustomCheckboxes().forEach((checkbox) => {
      checkbox.checked = false;
    });
    updateCustomSelection();
  });
  startCustomButton.addEventListener("click", startCustomPool);
  form.addEventListener("submit", checkBatch);
  clearButton.addEventListener("click", clearBatch);
  nextButton.addEventListener("click", nextBatch);
  restartButton.addEventListener("click", startNewRun);
  changeModeButton.addEventListener("click", showModeSelection);

  if (questions.length === 0) {
    modeButtons.forEach((button) => {
      button.disabled = true;
    });
    customNotice.textContent = "Nie udało się wczytać pytań.";
    customNotice.hidden = false;
  } else {
    renderModeCounts();
    renderCustomCategories();
    updateCustomSelection();
    showModeSelection();
  }
})();
