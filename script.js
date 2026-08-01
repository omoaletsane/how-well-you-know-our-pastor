/*
  ================================================================
  HOW WELL DO YOU KNOW OUR PASTOR & CHURCH?
  Rev. Stephen Motlhagodi — Modipane Assembly of God

  Each game selects:
  Pastor 10 | Modipane AoG 2 | AoG Botswana 2 | Bible 6
  ================================================================
*/

"use strict";

const QUESTION_COUNT = 20;

const SECTION_TARGETS = {
  Pastor: 10,
  "Modipane AoG": 2,
  "AoG Botswana": 2,
  Bible: 6
};

const questionBank = [
  {
    section: "Pastor", category: "Pastor", icon: "👨‍👩‍👧‍👦",
    question: "How many children does Rev. Stephen Motlhagodi have?",
    instruction: "Select the correct answer.",
    options: ["1", "2", "3", "4"], correctAnswer: "2"
  },
  {
    section: "Pastor", category: "Pastor", icon: "👧",
    question: "How many of his children are girls?",
    instruction: "Select the correct answer.",
    options: ["None", "One", "Three", "All"], correctAnswer: "All"
  },
  {
    section: "Pastor", category: "Pastor", icon: "👦",
    question: "How many of his children are boys?",
    instruction: "Select the correct answer.",
    options: ["None", "One", "Three", "All"], correctAnswer: "None"
  },
  {
    section: "Pastor", category: "Pastor", icon: "📖",
    question: "Which book of the Bible is his favourite?",
    instruction: "Select the correct book.",
    options: ["John", "Matthew", "Psalms", "Proverbs"], correctAnswer: "John"
  },
  {
    section: "Pastor", category: "Pastor", icon: "✨",
    question: "Which Bible verse does he treasure the most?",
    instruction: "Select the correct verse.",
    options: ["John 3:16", "Jeremiah 29:11", "Philippians 4:13", "Psalm 23:1"],
    correctAnswer: "John 3:16"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🔥",
    question: "Which Old Testament prophet or man of God does he admire the most?",
    instruction: "Select the correct answer.",
    options: ["Moses", "Elijah", "Elisha", "Daniel"], correctAnswer: "Elijah"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🎵",
    question: "Which type of gospel songs are his favourite?",
    instruction: "Select the best answer.",
    options: ["All gospel songs", "Most worship songs", "Most praise songs", "Most hymns"],
    correctAnswer: "Most hymns"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🎙️",
    question: "Which Bible character does he preach about most often?",
    instruction: "Select the correct answer.",
    options: ["David", "Peter", "Paul", "Joseph"], correctAnswer: "Paul"
  },
  {
    section: "Pastor", category: "Pastor", icon: "📚",
    question: "What is his favourite type of book to read besides the Bible?",
    instruction: "Select the correct answer.",
    options: ["Church history books", "Marriage books", "Science fiction books", "Traditional folklore books"],
    correctAnswer: "Church history books"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🗓️",
    question: "On which day does he usually lead the main church service?",
    instruction: "Select the correct day.",
    options: ["Tuesday", "Friday", "Thursday", "Sunday"], correctAnswer: "Sunday"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🕊️",
    question: "Which Christian virtue does he emphasize most in his preaching?",
    instruction: "Select the correct answer.",
    options: ["Love", "Faith", "Holiness", "Humility"], correctAnswer: "Faith"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🧒",
    question: "Which church ministry does he enjoy serving the most?",
    instruction: "Select the correct ministry.",
    options: ["Children's Ministry", "Youth Ministry", "Men's Ministry", "Women's Ministry", "Worship Team", "All equally"],
    correctAnswer: "Children's Ministry"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🙏",
    question: "What is his favourite time of day for prayer?",
    instruction: "Select the correct time.",
    options: ["Early Morning", "Afternoon", "Evening", "Late Night"], correctAnswer: "Early Morning"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🌍",
    question: "Which country would he most like to visit for a Christian conference or pilgrimage?",
    instruction: "Select the correct country.",
    options: ["Israel", "Egypt", "Ethiopia", "Tunisia"], correctAnswer: "Israel"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🗣️",
    question: "Which language does he primarily use when preaching?",
    instruction: "Select the correct answer.",
    options: ["English", "Setswana", "Both English and Setswana", "Another language"],
    correctAnswer: "Setswana"
  },
  {
    section: "Pastor", category: "Pastor", icon: "📜",
    question: "Which Gospel does he enjoy reading the most?",
    instruction: "Select the correct Gospel.",
    options: ["Matthew", "Mark", "Luke", "John"], correctAnswer: "John"
  },
  {
    section: "Pastor", category: "Pastor", icon: "🍇",
    question: "Which Fruit of the Spirit does he most encourage believers to develop?",
    instruction: "Select the correct answer.",
    options: ["Love", "Joy", "Peace", "Patience", "Kindness", "Goodness", "Faithfulness", "Gentleness", "Self-control"],
    correctAnswer: "Kindness"
  },
  {
    section: "Pastor", category: "Pastor", icon: "⏳",
    question: "How many years has he been serving in ministry?",
    instruction: "Select the best answer.",
    options: ["Less than 10 years", "More than 10 years", "More than 14 years", "More than 20 years"],
    correctAnswer: "More than 14 years"
  },
  {
    section: "Pastor", category: "Pastor", icon: "💬",
    question: "Which Christian saying does he use most often?",
    instruction: "Select the correct saying.",
    options: [
      "Modimo o mogolo e le ruri",
      "Modimo wa rona ke wa dimakatso ga a palelwe ke sepe",
      "Satane ga ana matla",
      "Lorato la Modimo le a makatsa"
    ],
    correctAnswer: "Modimo wa rona ke wa dimakatso ga a palelwe ke sepe"
  },
  {
    section: "Pastor", category: "Pastor", icon: "⭐",
    question: "Which word best summarizes his life and ministry?",
    instruction: "Select the correct word.",
    options: ["Faith", "Love", "Hope", "Grace", "Holiness", "Obedience"], correctAnswer: "Faith"
  },

  {
    section: "Modipane AoG", category: "Modipane AoG", icon: "⛪",
    question: "How many services are held each week at Modipane Assembly of God?",
    instruction: "Select the correct number.",
    options: ["2", "3", "4", "5"], correctAnswer: "3"
  },
  {
    section: "Modipane AoG", category: "Modipane AoG", icon: "✨",
    question: "What is the tagline of Modipane Assembly of God?",
    instruction: "Select the correct tagline.",
    options: [
      "Where the grace of God is more than enough",
      "Where faith transforms lives",
      "A place of hope, love and worship",
      "Building lives through Christ"
    ],
    correctAnswer: "Where the grace of God is more than enough"
  },
  {
    section: "Modipane AoG", category: "Modipane AoG", icon: "❄️",
    question: "What time does the Sunday service start in winter at Modipane AoG?",
    instruction: "Select the correct time.",
    options: ["08:30", "09:30", "10:30", "11:00"], correctAnswer: "10:30"
  },
  {
    section: "Modipane AoG", category: "Modipane AoG", icon: "☀️",
    question: "What time does the Sunday service start in summer at Modipane AoG?",
    instruction: "Select the correct time.",
    options: ["08:30", "09:30", "10:30", "11:00"], correctAnswer: "09:30"
  },
  {
    section: "Modipane AoG", category: "Modipane AoG", icon: "🙏",
    question: "What time does the Friday prayer service start at Modipane AoG?",
    instruction: "Select the correct time.",
    options: ["17:00", "17:30", "18:00", "18:30"], correctAnswer: "18:00"
  },

  {
    section: "AoG Botswana", category: "AoG Botswana", icon: "🇧🇼",
    question: "In which city is the headquarters of the Assemblies of God in Botswana?",
    instruction: "Select the correct city.",
    options: ["Francistown", "Maun", "Gaborone", "Lobatse"], correctAnswer: "Gaborone"
  },
  {
    section: "AoG Botswana", category: "AoG Botswana", icon: "🤝",
    question: "Which of the following is one of the core ministries of the Assemblies of God?",
    instruction: "Select the correct answer.",
    options: ["Children's Ministry", "Youth Ministry", "Women's Ministries", "All of the above"],
    correctAnswer: "All of the above"
  },
  {
    section: "AoG Botswana", category: "AoG Botswana", icon: "📅",
    question: "Which annual event brings together Assemblies of God churches from across Botswana?",
    instruction: "Select the correct event.",
    options: ["National Conference", "General Council", "National Camp Meeting", "Annual Bible Conference"],
    correctAnswer: "Annual Bible Conference"
  },
  {
    section: "AoG Botswana", category: "AoG Botswana", icon: "🔥",
    question: "What is the motto of the Assemblies of God Botswana Church?",
    instruction: "Select the correct motto.",
    options: [
      "Equipping Servant Leaders—everywhere!",
      "Making disciples and preaching the Gospel",
      "A Spirit filled Missional Church",
      "Reaching the Lost & Equipping the Found"
    ],
    correctAnswer: "A Spirit filled Missional Church"
  },
  {
    section: "AoG Botswana", category: "AoG Botswana", icon: "✝️",
    question: "Which description best fits the Assemblies of God?",
    instruction: "Select the correct answer.",
    options: [
      "A Pentecostal Christian denomination",
      "A Catholic denomination",
      "An Anglican denomination",
      "A Presbyterian denomination"
    ],
    correctAnswer: "A Pentecostal Christian denomination"
  },

  {
    section: "Bible", category: "Bible", icon: "🌈",
    question: "Who was the first person in the Bible to build an altar to the Lord after the flood?",
    instruction: "Select the correct answer.",
    options: ["Abraham", "Noah", "Isaac", "Jacob"], correctAnswer: "Noah"
  },
  {
    section: "Bible", category: "Bible", icon: "👑",
    question: "Which king was struck with leprosy after unlawfully burning incense in the temple?",
    instruction: "Select the correct king.",
    options: ["Saul", "David", "Uzziah", "Hezekiah"], correctAnswer: "Uzziah"
  },
  {
    section: "Bible", category: "Bible", icon: "🦴",
    question: "Which prophet saw a valley full of dry bones come back to life?",
    instruction: "Select the correct prophet.",
    options: ["Jeremiah", "Ezekiel", "Isaiah", "Daniel"], correctAnswer: "Ezekiel"
  },
  {
    section: "Bible", category: "Bible", icon: "👸",
    question: "Which woman became queen of Persia and saved the Jewish people?",
    instruction: "Select the correct answer.",
    options: ["Ruth", "Deborah", "Esther", "Hannah"], correctAnswer: "Esther"
  },
  {
    section: "Bible", category: "Bible", icon: "🌳",
    question: "Who climbed a sycamore tree to see Jesus?",
    instruction: "Select the correct answer.",
    options: ["Bartimaeus", "Zacchaeus", "Nicodemus", "Matthew"], correctAnswer: "Zacchaeus"
  },
  {
    section: "Bible", category: "Bible", icon: "👥",
    question: "Which disciple replaced Judas Iscariot among the Twelve Apostles?",
    instruction: "Select the correct disciple.",
    options: ["Barnabas", "Matthias", "Silas", "Stephen"], correctAnswer: "Matthias"
  },
  {
    section: "Bible", category: "Bible", icon: "🏝️",
    question: "On which island did John receive the Revelation of Jesus Christ?",
    instruction: "Select the correct island.",
    options: ["Crete", "Cyprus", "Patmos", "Malta"], correctAnswer: "Patmos"
  },
  {
    section: "Bible", category: "Bible", icon: "🗿",
    question: "Who interpreted King Nebuchadnezzar's dream of the great statue?",
    instruction: "Select the correct answer.",
    options: ["Joseph", "Daniel", "Ezekiel", "Ezra"], correctAnswer: "Daniel"
  },
  {
    section: "Bible", category: "Bible", icon: "⚔️",
    question: "Which judge defeated the Midianites with only 300 men?",
    instruction: "Select the correct judge.",
    options: ["Samson", "Jephthah", "Gideon", "Ehud"], correctAnswer: "Gideon"
  },
  {
    section: "Bible", category: "Bible", icon: "📜",
    question: "Which king of Judah found the Book of the Law during the renovation of the temple?",
    instruction: "Select the correct king.",
    options: ["Hezekiah", "Josiah", "Asa", "Jehoshaphat"], correctAnswer: "Josiah"
  },
  {
    section: "Bible", category: "Bible", icon: "💍",
    question: "Which prophet was instructed to marry Gomer?",
    instruction: "Select the correct prophet.",
    options: ["Amos", "Hosea", "Micah", "Joel"], correctAnswer: "Hosea"
  },
  {
    section: "Bible", category: "Bible", icon: "✋",
    question: "Which king saw the mysterious handwriting on the wall?",
    instruction: "Select the correct king.",
    options: ["Darius", "Belshazzar", "Nebuchadnezzar", "Cyrus"], correctAnswer: "Belshazzar"
  },
  {
    section: "Bible", category: "Bible", icon: "👩",
    question: "Who was the mother of Samuel?",
    instruction: "Select the correct answer.",
    options: ["Elizabeth", "Hannah", "Naomi", "Abigail"], correctAnswer: "Hannah"
  },
  {
    section: "Bible", category: "Bible", icon: "🗡️",
    question: "Which disciple cut off the ear of the high priest's servant?",
    instruction: "Select the correct disciple.",
    options: ["James", "Peter", "John", "Andrew"], correctAnswer: "Peter"
  },
  {
    section: "Bible", category: "Bible", icon: "👂",
    question: "What was the name of the high priest's servant whose ear Peter cut off?",
    instruction: "Select the correct name.",
    options: ["Malchus", "Caiaphas", "Annas", "Barabbas"], correctAnswer: "Malchus"
  }
];

/* ================================================================
   APPLICATION STATE
   ================================================================ */

const state = {
  selectedQuestions: [],
  currentIndex: 0,
  correct: 0,
  answered: false,
  playerName: "",
  soundOn: true,
  selectedOption: "",
  sectionScores: {
    Pastor: 0,
    "Modipane AoG": 0,
    "AoG Botswana": 0,
    Bible: 0
  }
};

const screens = {
  welcome: document.getElementById("welcomeScreen"),
  quiz: document.getElementById("quizScreen"),
  result: document.getElementById("resultScreen")
};

const els = {
  playerName: document.getElementById("playerName"),
  startBtn: document.getElementById("startBtn"),
  restartTopBtn: document.getElementById("restartTopBtn"),
  soundToggle: document.getElementById("soundToggle"),
  playerGreeting: document.getElementById("playerGreeting"),
  currentQuestionNumber: document.getElementById("currentQuestionNumber"),
  progressTrack: document.querySelector(".progress-track"),
  progressBar: document.getElementById("progressBar"),
  correctCount: document.getElementById("correctCount"),
  remainingCount: document.getElementById("remainingCount"),
  questionCategory: document.getElementById("questionCategory"),
  questionTypeBadge: document.getElementById("questionTypeBadge"),
  questionIcon: document.getElementById("questionIcon"),
  questionText: document.getElementById("questionText"),
  questionInstruction: document.getElementById("questionInstruction"),
  answerForm: document.getElementById("answerForm"),
  multipleChoiceContainer: document.getElementById("multipleChoiceContainer"),
  textAnswerContainer: document.getElementById("textAnswerContainer"),
  answerInput: document.getElementById("answerInput"),
  answerWrap: document.querySelector(".answer-wrap"),
  answerStatusIcon: document.getElementById("answerStatusIcon"),
  feedbackText: document.getElementById("feedbackText"),
  submitAnswerBtn: document.getElementById("submitAnswerBtn"),
  nextQuestionBtn: document.getElementById("nextQuestionBtn"),
  resultHeading: document.getElementById("resultHeading"),
  resultSummary: document.getElementById("resultSummary"),
  scorePercentage: document.getElementById("scorePercentage"),
  scoreRing: document.querySelector(".score-ring"),
  meterFill: document.getElementById("meterFill"),
  meterMarker: document.getElementById("meterMarker"),
  pastorMessage: document.getElementById("pastorMessage"),
  knowledgeMessage: document.getElementById("knowledgeMessage"),
  ratingMessage: document.getElementById("ratingMessage"),
  finalCorrect: document.getElementById("finalCorrect"),
  finalWrong: document.getElementById("finalWrong"),
  finalTotal: document.getElementById("finalTotal"),
  pastorSectionScore: document.getElementById("pastorSectionScore"),
  modipaneSectionScore: document.getElementById("modipaneSectionScore"),
  botswanaSectionScore: document.getElementById("botswanaSectionScore"),
  bibleSectionScore: document.getElementById("bibleSectionScore"),
  playAgainBtn: document.getElementById("playAgainBtn"),
  shareBtn: document.getElementById("shareBtn"),
  shareFeedback: document.getElementById("shareFeedback"),
  confetti: document.getElementById("confetti")
};

function normalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[.,'’"!?():;]/g, " ")
    .replace(/[-_/\\]+/g, " ")
    .replace(/\s+/g, " ");
}

function shuffle(items) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [
      result[randomIndex],
      result[index]
    ];
  }

  return result;
}

function showScreen(screenName) {
  Object.values(screens).forEach(screen => {
    if (!screen) return;
    screen.classList.remove("active");
    screen.setAttribute("aria-hidden", "true");
  });

  const selected = screens[screenName];

  if (selected) {
    selected.classList.add("active");
    selected.setAttribute("aria-hidden", "false");
  }
}

function getSectionQuestions(sectionName) {
  return questionBank.filter(question => question.section === sectionName);
}

function buildQuestionSelection() {
  const selected = [];

  Object.entries(SECTION_TARGETS).forEach(([sectionName, targetCount]) => {
    const available = shuffle(getSectionQuestions(sectionName));

    if (available.length < targetCount) {
      throw new Error(
        `${sectionName} requires ${targetCount} questions, but only ` +
        `${available.length} are available.`
      );
    }

    selected.push(...available.slice(0, targetCount));
  });

  return shuffle(selected);
}

function validateQuestionBank() {
  Object.entries(SECTION_TARGETS).forEach(([sectionName, requiredCount]) => {
    const availableCount = getSectionQuestions(sectionName).length;

    if (availableCount < requiredCount) {
      console.error(
        `${sectionName}: ${availableCount} available; ${requiredCount} required.`
      );
    }
  });

  questionBank.forEach((question, index) => {
    const questionNumber = index + 1;

    if (!Array.isArray(question.options) || question.options.length < 2) {
      console.warn(`Question ${questionNumber} needs at least two options.`);
    }

    if (
      !question.options.some(
        option => normalize(option) === normalize(question.correctAnswer)
      )
    ) {
      console.warn(
        `Question ${questionNumber}: correctAnswer is not listed in options.`
      );
    }
  });
}

function updateSoundButton() {
  if (!els.soundToggle) return;

  els.soundToggle.textContent = state.soundOn ? "🔊" : "🔇";
  els.soundToggle.setAttribute(
    "aria-label",
    state.soundOn ? "Turn sound off" : "Turn sound on"
  );
  els.soundToggle.title = state.soundOn ? "Sound on" : "Sound off";
}

function playTone(type = "correct") {
  if (!state.soundOn) return;

  const AudioContextClass =
    window.AudioContext ||
    window.webkitAudioContext;

  if (!AudioContextClass) return;

  try {
    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const now = audioContext.currentTime;

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    if (type === "correct") {
      oscillator.frequency.setValueAtTime(520, now);
      oscillator.frequency.exponentialRampToValueAtTime(780, now + 0.18);
    } else {
      oscillator.frequency.setValueAtTime(260, now);
      oscillator.frequency.exponentialRampToValueAtTime(150, now + 0.25);
    }

    gainNode.gain.setValueAtTime(0.1, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    oscillator.start(now);
    oscillator.stop(now + 0.3);

    oscillator.addEventListener("ended", () => {
      audioContext.close().catch(() => {});
    });
  } catch (error) {
    console.warn("Sound could not be played:", error);
  }
}

function clearChoices() {
  if (els.multipleChoiceContainer) {
    els.multipleChoiceContainer.innerHTML = "";
  }
}

function setChoiceButtonsDisabled(disabled) {
  els.multipleChoiceContainer
    ?.querySelectorAll(".choice-button")
    .forEach(button => {
      button.disabled = disabled;
    });
}

function selectChoice(button, option) {
  if (state.answered || !els.multipleChoiceContainer) return;

  state.selectedOption = option;

  els.multipleChoiceContainer
    .querySelectorAll(".choice-button")
    .forEach(choiceButton => {
      const selected = choiceButton === button;
      choiceButton.classList.toggle("selected", selected);
      choiceButton.setAttribute("aria-pressed", String(selected));
    });

  if (els.feedbackText) {
    els.feedbackText.textContent = "";
    els.feedbackText.className = "feedback-text";
  }
}

function renderChoiceOptions(question) {
  if (!els.multipleChoiceContainer) return;

  clearChoices();

  shuffle(question.options).forEach((option, index) => {
    const button = document.createElement("button");
    const letter = document.createElement("span");
    const text = document.createElement("span");

    button.type = "button";
    button.className = "choice-button";
    button.dataset.option = option;
    button.setAttribute("aria-pressed", "false");

    letter.className = "choice-letter";
    letter.textContent = String.fromCharCode(65 + index);

    text.className = "choice-text";
    text.textContent = option;

    button.append(letter, text);
    button.addEventListener("click", () => selectChoice(button, option));

    els.multipleChoiceContainer.appendChild(button);
  });
}

function resetAnswerArea() {
  state.answered = false;
  state.selectedOption = "";

  clearChoices();

  if (els.feedbackText) {
    els.feedbackText.textContent = "";
    els.feedbackText.className = "feedback-text";
  }

  if (els.submitAnswerBtn) {
    els.submitAnswerBtn.hidden = false;
    els.submitAnswerBtn.disabled = false;
  }

  els.nextQuestionBtn?.classList.add("hidden");
}

function updateProgress() {
  const total = state.selectedQuestions.length;
  const current = state.currentIndex + 1;
  const percentage = total > 0 ? (current / total) * 100 : 0;

  if (els.currentQuestionNumber) {
    els.currentQuestionNumber.textContent = `${current} of ${total}`;
  }

  if (els.progressBar) {
    els.progressBar.style.width = `${percentage}%`;
  }

  els.progressTrack?.setAttribute(
    "aria-valuenow",
    String(Math.round(percentage))
  );

  if (els.correctCount) {
    els.correctCount.textContent = String(state.correct);
  }

  if (els.remainingCount) {
    els.remainingCount.textContent = String(Math.max(total - current, 0));
  }
}

function displayQuestion() {
  const question = state.selectedQuestions[state.currentIndex];

  if (!question) {
    showResult();
    return;
  }

  resetAnswerArea();
  updateProgress();

  if (els.questionCategory) {
    els.questionCategory.textContent = question.category;
  }

  if (els.questionTypeBadge) {
    els.questionTypeBadge.textContent = "🔘 Multiple Choice";
  }

  if (els.questionIcon) {
    els.questionIcon.textContent = question.icon || "❓";
  }

  if (els.questionText) {
    els.questionText.textContent = question.question;
  }

  if (els.questionInstruction) {
    els.questionInstruction.textContent =
      question.instruction || "Select the correct answer.";
  }

  els.textAnswerContainer?.classList.add("hidden");
  els.multipleChoiceContainer?.classList.remove("hidden");

  renderChoiceOptions(question);
}

function resetSectionScores() {
  state.sectionScores = {
    Pastor: 0,
    "Modipane AoG": 0,
    "AoG Botswana": 0,
    Bible: 0
  };
}

function startQuiz() {
  const enteredName = els.playerName?.value.trim() || "";

  state.playerName = enteredName || "Player";
  state.selectedQuestions = buildQuestionSelection();
  state.currentIndex = 0;
  state.correct = 0;
  state.answered = false;
  state.selectedOption = "";

  resetSectionScores();

  if (els.playerGreeting) {
    els.playerGreeting.textContent = `Good luck, ${state.playerName}!`;
  }

  els.restartTopBtn?.classList.remove("hidden");

  showScreen("quiz");
  displayQuestion();
}

function markChoiceFeedback(question, correct) {
  els.multipleChoiceContainer
    ?.querySelectorAll(".choice-button")
    .forEach(button => {
      const option = button.dataset.option || "";
      const correctOption =
        normalize(option) === normalize(question.correctAnswer);
      const selectedOption =
        normalize(option) === normalize(state.selectedOption);

      if (correctOption) {
        button.classList.add("correct");
      }

      if (selectedOption && !correct) {
        button.classList.add("incorrect");
      }
    });
}

function submitAnswer(event) {
  event.preventDefault();

  if (state.answered) return;

  const question = state.selectedQuestions[state.currentIndex];
  if (!question) return;

  if (!state.selectedOption) {
    if (els.feedbackText) {
      els.feedbackText.textContent =
        "Please select an answer before continuing.";
      els.feedbackText.className = "feedback-text incorrect";
    }
    return;
  }

  state.answered = true;

  const correct =
    normalize(state.selectedOption) === normalize(question.correctAnswer);

  setChoiceButtonsDisabled(true);
  markChoiceFeedback(question, correct);

  if (els.submitAnswerBtn) {
    els.submitAnswerBtn.hidden = true;
    els.submitAnswerBtn.disabled = true;
  }

  if (els.nextQuestionBtn) {
    els.nextQuestionBtn.classList.remove("hidden");
    els.nextQuestionBtn.textContent =
      state.currentIndex === state.selectedQuestions.length - 1
        ? "See My Result →"
        : "Next Question →";
  }

  if (correct) {
    state.correct += 1;
    state.sectionScores[question.section] += 1;

    if (els.feedbackText) {
      els.feedbackText.textContent = "Correct! Well done.";
      els.feedbackText.className = "feedback-text correct";
    }

    playTone("correct");
  } else {
    if (els.feedbackText) {
      els.feedbackText.textContent =
        `Not quite. Correct answer: ${question.correctAnswer}`;
      els.feedbackText.className = "feedback-text incorrect";
    }

    playTone("wrong");
  }

  if (els.correctCount) {
    els.correctCount.textContent = String(state.correct);
  }

  if (els.remainingCount) {
    els.remainingCount.textContent = String(
      Math.max(
        state.selectedQuestions.length - (state.currentIndex + 1),
        0
      )
    );
  }

  window.setTimeout(() => els.nextQuestionBtn?.focus(), 150);
}

function nextQuestion() {
  if (!state.answered) return;

  if (state.currentIndex >= state.selectedQuestions.length - 1) {
    showResult();
    return;
  }

  state.currentIndex += 1;
  displayQuestion();
}

function getScoreRating(score) {
  if (score === 100) {
    return {
      heading: "Outstanding!",
      message:
        "You know Rev. Stephen Motlhagodi, the Church and the Bible exceptionally well!"
    };
  }

  if (score >= 80) {
    return {
      heading: "Excellent knowledge!",
      message:
        "You have excellent knowledge of the Pastor, Church and Bible."
    };
  }

  if (score >= 60) {
    return {
      heading: "Good knowledge!",
      message:
        "You know a great deal about the Pastor, Church and Bible."
    };
  }

  if (score >= 40) {
    return {
      heading: "Fair knowledge!",
      message:
        "You know some important things, with more still to discover."
    };
  }

  if (score >= 20) {
    return {
      heading: "Keep learning!",
      message:
        "There is much more to learn about the Pastor, Church and Bible."
    };
  }

  return {
    heading: "The journey has begun!",
    message:
      "Keep learning more about your Pastor, Church and the Word of God."
  };
}

function getScoreColor(score) {
  if (score >= 80) return "#147a43";
  if (score >= 60) return "#63ad67";
  if (score >= 40) return "#d4a32d";
  if (score >= 20) return "#e38342";
  return "#d94d4d";
}

function updateSectionBreakdown() {
  if (els.pastorSectionScore) {
    els.pastorSectionScore.textContent =
      `${state.sectionScores.Pastor}/${SECTION_TARGETS.Pastor}`;
  }

  if (els.modipaneSectionScore) {
    els.modipaneSectionScore.textContent =
      `${state.sectionScores["Modipane AoG"]}/${SECTION_TARGETS["Modipane AoG"]}`;
  }

  if (els.botswanaSectionScore) {
    els.botswanaSectionScore.textContent =
      `${state.sectionScores["AoG Botswana"]}/${SECTION_TARGETS["AoG Botswana"]}`;
  }

  if (els.bibleSectionScore) {
    els.bibleSectionScore.textContent =
      `${state.sectionScores.Bible}/${SECTION_TARGETS.Bible}`;
  }
}

function showResult() {
  const total = state.selectedQuestions.length;
  const score = total > 0
    ? Math.round((state.correct / total) * 100)
    : 0;

  const wrong = total - state.correct;
  const rating = getScoreRating(score);
  const scoreColor = getScoreColor(score);

  showScreen("result");
  els.restartTopBtn?.classList.add("hidden");

  if (els.resultHeading) {
    els.resultHeading.textContent = rating.heading;
  }

  if (els.resultSummary) {
    els.resultSummary.textContent =
      `${state.playerName}, you answered ${state.correct} ` +
      `out of ${total} questions correctly.`;
  }

  if (els.scorePercentage) {
    els.scorePercentage.textContent = `${score}%`;
  }

  if (els.scoreRing) {
    els.scoreRing.style.background =
      `conic-gradient(${scoreColor} ${score * 3.6}deg, #e9ecf4 0deg)`;
  }

  if (els.finalCorrect) els.finalCorrect.textContent = String(state.correct);
  if (els.finalWrong) els.finalWrong.textContent = String(wrong);
  if (els.finalTotal) els.finalTotal.textContent = String(total);

  if (els.knowledgeMessage) {
    els.knowledgeMessage.textContent = `You scored ${score}%`;
  }

  if (els.ratingMessage) {
    els.ratingMessage.textContent = rating.message;
  }

  if (els.pastorMessage) {
    els.pastorMessage.classList.remove("pop");
    window.setTimeout(() => {
      els.pastorMessage.classList.add("pop");
    }, 350);
  }

  if (els.meterFill) {
    els.meterFill.style.width = "0%";
    window.setTimeout(() => {
      els.meterFill.style.width = `${score}%`;
    }, 150);
  }

  if (els.meterMarker) {
    els.meterMarker.style.left = "0%";
    window.setTimeout(() => {
      els.meterMarker.style.left =
        `${Math.max(1.5, Math.min(98.5, score))}%`;
    }, 150);
  }

  updateSectionBreakdown();

  if (els.shareFeedback) {
    els.shareFeedback.textContent = "";
  }

  if (score >= 60) {
    createConfetti();
  }

  playTone(score >= 60 ? "correct" : "wrong");
}

function restartGame() {
  state.selectedQuestions = [];
  state.currentIndex = 0;
  state.correct = 0;
  state.answered = false;
  state.selectedOption = "";

  resetSectionScores();

  if (els.meterFill) els.meterFill.style.width = "0%";
  if (els.meterMarker) els.meterMarker.style.left = "0%";
  if (els.shareFeedback) els.shareFeedback.textContent = "";
  if (els.confetti) els.confetti.innerHTML = "";

  els.pastorMessage?.classList.remove("pop");

  startQuiz();
}

async function shareResult() {
  const total = state.selectedQuestions.length;
  const score = total > 0
    ? Math.round((state.correct / total) * 100)
    : 0;

  const shareText =
    `${state.playerName} scored ${score}% in the ` +
    `"How Well Do You Know Our Pastor & Church?" quiz. ` +
    `Can you do better?`;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "Pastor & Church Quiz",
        text: shareText,
        url: window.location.href
      });

      if (els.shareFeedback) {
        els.shareFeedback.textContent =
          "Thank you for sharing your result.";
      }

      return;
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(
        `${shareText} ${window.location.href}`
      );

      if (els.shareFeedback) {
        els.shareFeedback.textContent =
          "Your result and game link were copied.";
      }

      return;
    }

    if (els.shareFeedback) {
      els.shareFeedback.textContent =
        "Copy the page address to share your result.";
    }
  } catch (error) {
    if (error.name !== "AbortError" && els.shareFeedback) {
      els.shareFeedback.textContent =
        "Sharing was unavailable. Please copy the page link manually.";
    }
  }
}

function createConfetti() {
  if (!els.confetti) return;

  els.confetti.innerHTML = "";

  const symbols = ["🎉", "✨", "🎊", "⭐", "💫", "🙏"];

  for (let index = 0; index < 45; index += 1) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.8}s`;
    piece.style.animationDuration =
      `${2.5 + Math.random() * 2.5}s`;
    piece.style.fontSize =
      `${12 + Math.random() * 18}px`;

    els.confetti.appendChild(piece);
  }

  window.setTimeout(() => {
    if (els.confetti) {
      els.confetti.innerHTML = "";
    }
  }, 6000);
}

const privacyToggle = document.getElementById("privacyToggle");
const privacyContent = document.getElementById("privacyContent");
const privacyArrow = document.getElementById("privacyArrow");

if (privacyToggle && privacyContent) {
  privacyToggle.addEventListener("click", () => {
    const expanded =
      privacyToggle.getAttribute("aria-expanded") === "true";

    privacyToggle.setAttribute(
      "aria-expanded",
      String(!expanded)
    );

    privacyContent.classList.toggle("open", !expanded);
    privacyContent.setAttribute("aria-hidden", String(expanded));
    privacyArrow?.classList.toggle("rotated", !expanded);
  });
}

function handlePlayerNameEnter(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    startQuiz();
  }
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  updateSoundButton();

  if (state.soundOn) {
    playTone("correct");
  }
}

els.startBtn?.addEventListener("click", startQuiz);
els.playerName?.addEventListener("keydown", handlePlayerNameEnter);
els.answerForm?.addEventListener("submit", submitAnswer);
els.nextQuestionBtn?.addEventListener("click", nextQuestion);
els.playAgainBtn?.addEventListener("click", restartGame);
els.restartTopBtn?.addEventListener("click", restartGame);
els.shareBtn?.addEventListener("click", shareResult);
els.soundToggle?.addEventListener("click", toggleSound);

document.addEventListener("keydown", event => {
  const quizActive = screens.quiz?.classList.contains("active");

  if (!quizActive) return;

  if (
    !state.answered &&
    /^[1-9]$/.test(event.key) &&
    els.multipleChoiceContainer
  ) {
    const optionIndex = Number(event.key) - 1;
    const button =
      els.multipleChoiceContainer
        .querySelectorAll(".choice-button")[optionIndex];

    if (button) {
      event.preventDefault();
      button.click();
      button.focus();
    }

    return;
  }

  if (
    event.key === "Enter" &&
    state.answered &&
    els.nextQuestionBtn &&
    !els.nextQuestionBtn.classList.contains("hidden")
  ) {
    event.preventDefault();
    nextQuestion();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  validateQuestionBank();
  showScreen("welcome");
  updateSoundButton();
  els.restartTopBtn?.classList.add("hidden");
  els.playerName?.focus();
});


