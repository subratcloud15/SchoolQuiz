// Math Quizzer 1 - Application Controller (Multi-Subject, Multi-Role & CMS Edition)

// State variables
let quizState = {
  currentUser: null, // User object: { username, role }
  currentSubject: 'Math', // 'Math' or 'English'
  selectedTopics: [],
  totalQuestions: 10,
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  startTime: null,
  endTime: null,
  timerInterval: null,
  missedQuestions: [],
  history: [],
  questionsDatabase: [],
  users: []
};

// Default seed accounts
const DEFAULT_USERS = [
  { username: "admin", password: "admin123", role: "Admin", status: "approved" },
  { username: "teacher", password: "teacher123", role: "Teacher", status: "approved" },
  { username: "student", password: "student123", role: "Student", status: "approved" }
];

// DOM Elements
const elements = {
  themeToggle: document.getElementById('theme-toggle'),
  themeIcon: document.getElementById('theme-icon'),
  homeHeaderBtn: document.getElementById('home-header-btn'),
  subjectNavBar: document.getElementById('subject-nav-bar'),
  subjectMathBtn: document.getElementById('subject-math-btn'),
  subjectEnglishBtn: document.getElementById('subject-english-btn'),
  
  // Auth Screen
  authScreen: document.getElementById('auth-screen'),
  loginForm: document.getElementById('login-form'),
  signupForm: document.getElementById('signup-form'),
  tabLoginBtn: document.getElementById('tab-login-btn'),
  tabSignupBtn: document.getElementById('tab-signup-btn'),
  loginUsernameInput: document.getElementById('login-username'),
  loginPasswordInput: document.getElementById('login-password'),
  loginErrorMsg: document.getElementById('login-error-msg'),
  signupUsernameInput: document.getElementById('signup-username'),
  signupPasswordInput: document.getElementById('signup-password'),
  signupRoleInput: document.getElementById('signup-role'),
  signupErrorMsg: document.getElementById('signup-error-msg'),
  guestLoginBtn: document.getElementById('guest-login-btn'),

  // Header Profile Section
  userProfileBlock: document.getElementById('user-profile-block'),
  userNameLabel: document.getElementById('user-name-label'),
  userRoleBadge: document.getElementById('user-role-badge'),
  dashboardToggleBtn: document.getElementById('dashboard-toggle-btn'),
  logoutBtn: document.getElementById('logout-btn'),
  
  // Setup Screen
  setupScreen: document.getElementById('setup-screen'),
  topicsContainer: document.getElementById('topics-checkbox-container'),
  selectAllBtn: document.getElementById('select-all-btn'),
  deselectAllBtn: document.getElementById('deselect-all-btn'),
  topicErrorMsg: document.getElementById('topic-error-msg'),
  qtyInput: document.getElementById('question-count-input'),
  qtySlider: document.getElementById('question-count-slider'),
  startQuizBtn: document.getElementById('start-quiz-btn'),
  quizDifficultySelect: document.getElementById('quiz-difficulty-select'),
  historyCard: document.getElementById('history-card'),
  historyTableBody: document.getElementById('history-table-body'),
  clearHistoryBtn: document.getElementById('clear-history-btn'),
  
  // Quiz Screen
  quizScreen: document.getElementById('quiz-screen'),
  progressText: document.getElementById('progress-text'),
  progressFill: document.getElementById('progress-fill'),
  timerDisplay: document.getElementById('timer-display'),
  tagTopic: document.getElementById('tag-topic-display'),
  tagSublesson: document.getElementById('tag-sublesson-display'),
  questionText: document.getElementById('question-text-display'),
  optionsGrid: document.getElementById('options-grid'),
  feedbackPanel: document.getElementById('feedback-panel'),
  feedbackStatusIcon: document.getElementById('feedback-status-icon'),
  feedbackStatusTitle: document.getElementById('feedback-status-title'),
  explanationText: document.getElementById('explanation-text'),
  nextBtn: document.getElementById('next-btn'),
  
  // Results Screen
  resultsScreen: document.getElementById('results-screen'),
  badgeContainer: document.getElementById('badge-container'),
  scoreFraction: document.getElementById('score-fraction-display'),
  scorePercent: document.getElementById('score-percent-display'),
  gradeMessage: document.getElementById('grade-message'),
  completionTimeStamp: document.getElementById('completion-time-stamp'),
  statTime: document.getElementById('stat-time'),
  statAccuracy: document.getElementById('stat-accuracy'),
  statAvgSpeed: document.getElementById('stat-avg-speed'),
  reviewIntro: document.getElementById('review-intro'),
  reviewList: document.getElementById('review-list-container'),
  goSetupBtn: document.getElementById('go-setup-btn'),
  retakeBtn: document.getElementById('retake-btn'),

  // Dashboard Screen
  dashboardScreen: document.getElementById('dashboard-screen'),
  closeDashboardBtn: document.getElementById('close-dashboard-btn'),
  dashTabQuestions: document.getElementById('dash-tab-questions'),
  dashTabAnalytics: document.getElementById('dash-tab-analytics'),
  dashTabUsers: document.getElementById('dash-tab-users'),
  dashPanelQuestions: document.getElementById('dash-panel-questions'),
  dashPanelAnalytics: document.getElementById('dash-panel-analytics'),
  dashPanelUsers: document.getElementById('dash-panel-users'),

  // Filter & Editor elements
  filterSubject: document.getElementById('filter-subject'),
  filterTopic: document.getElementById('filter-topic'),
  addQuestionBtn: document.getElementById('add-question-btn'),
  autoGenerateAddBtn: document.getElementById('auto-generate-add-btn'),
  filterDifficulty: document.getElementById('filter-difficulty'),
  questionsEditorList: document.getElementById('questions-editor-list'),

  // Analytics elements
  metricAvgScore: document.getElementById('metric-avg-score'),
  metricTotalQuizzes: document.getElementById('metric-total-quizzes'),
  metricMostMissed: document.getElementById('metric-most-missed'),
  analyticsTableBody: document.getElementById('analytics-table-body'),
  clearAllHistoryBtn: document.getElementById('clear-all-history-btn'),

  // User Management elements
  createUserForm: document.getElementById('create-user-form'),
  createUsernameInput: document.getElementById('create-username'),
  createPasswordInput: document.getElementById('create-password'),
  createRoleInput: document.getElementById('create-role'),
  createUserError: document.getElementById('create-user-error'),
  usersTableBody: document.getElementById('users-table-body'),

  // Modal elements
  questionModal: document.getElementById('question-modal'),
  closeModalBtn: document.getElementById('close-modal-btn'),
  cancelModalBtn: document.getElementById('cancel-modal-btn'),
  questionForm: document.getElementById('question-form'),
  modalQuestionId: document.getElementById('modal-question-id'),
  modalSubject: document.getElementById('modal-subject'),
  modalGrade: document.getElementById('modal-grade'),
  modalTopic: document.getElementById('modal-topic'),
  modalSublesson: document.getElementById('modal-sublesson'),
  modalPrompt: document.getElementById('modal-prompt'),
  modalChoiceA: document.getElementById('modal-choice-a'),
  modalChoiceB: document.getElementById('modal-choice-b'),
  modalChoiceC: document.getElementById('modal-choice-c'),
  modalChoiceD: document.getElementById('modal-choice-d'),
  modalCorrectAnswer: document.getElementById('modal-correct-answer'),
  modalExplanation: document.getElementById('modal-explanation'),
  signupSuccessMsg: document.getElementById('signup-success-msg'),
  pendingApprovalsSection: document.getElementById('pending-approvals-section'),
  pendingUsersTableBody: document.getElementById('pending-users-table-body'),
  geminiSuggestBtn: document.getElementById('gemini-suggest-btn'),
  geminiAlert: document.getElementById('gemini-alert')
};

// Topic display metadata (short descriptions)
const TOPIC_DESCRIPTIONS = {
  "Integers": "Absolute values, arithmetic operations, and additive inverses.",
  "Decimals": "Decimal alignment, division, power of 10 scaling.",
  "Rational numbers": "Comparing, converting, and multiplying fractions/decimals.",
  "Exponents and powers of 10": "Scientific values, power multipliers, base exponents.",
  "Properties and mixed operations": "Distributive expansions, PEMDAS operations.",
  "Percents, ratios, and rates": "Unit rates, percentages, simple interest, percent change.",
  "Proportions and proportional relationships": "Constants of proportionality, ratio formulas.",
  "Algebra": "Writing and solving equations/inequalities, expand/factor.",
  "Geometry": "Base areas, circle sections, volume/surface area, angles.",
  "Statistics and probability": "Mean/median calculations, histograms, plot reading, probability."
};

const ENGLISH_TOPIC_DESCRIPTIONS = {
  "Organizing writing": "Order topics, organize by topic, remove sentences, topic sentences.",
  "Developing and supporting arguments": "Fact vs opinion, choose claims evidence, logical fallacies.",
  "Craft and style": "Personification, sentence models, stronger action verbs.",
  "Identifying text evidence": "Supporting details in informational and literary texts.",
  "Writing clearly and concisely": "Transition words, conjunctive adverbs.",
  "Editing and revising": "Common confused words, suggest appropriate revisions.",
  "Research skills": "Relevant sources, Works Cited, in-text citations, plagiarism.",
  "Prefixes and suffixes": "Word affixes, re-, sub-, mis-, -able, -ible.",
  "Greek and Latin roots": "Clues to word meaning, common Latin/Greek bases.",
  "Synonyms and antonyms": "Select synonym/antonym in contextual reading.",
  "Homophones": "Choose homophones, match definitions.",
  "Idioms and adages": "Determine figurative meanings from context clues.",
  "Word choice and usage": "Positive and negative connotations, word differences.",
  "Analogies & Context clues": "Solve analogies, context clues, academic vocab.",
  "Domain-specific vocabulary & Reference skills": "Alphabetical order, dictionary/thesaurus entries.",
  "Spelling": "Prefixes, suffixes, affixes, base root elements.",
  "Sentences, fragments, and run-ons": "Run-ons, fragments, independent/dependent clauses.",
  "Nouns, Pronouns, and Antecedents": "Plurals, possessives, vague pronoun reference.",
  "Verb types, Subject-verb agreement, and Verb tense": "Verb agreement, tenses, linking/modal verbs.",
  "Adjectives, Adverbs, Prepositions, Objects, and Conjunctions": "Objects, prepositions, conjunction types.",
  "Contractions, Punctuation, Capitalization, and Formatting": "Commas, capitalization, titles, quotes."
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadUsers();
  quizState.questionsDatabase = initializeQuestionDatabase();
  setupEventListeners();
  checkSession();
});

// Load Users Database
function loadUsers() {
  const usersJson = localStorage.getItem('math-quizzer-users');
  if (!usersJson) {
    localStorage.setItem('math-quizzer-users', JSON.stringify(DEFAULT_USERS));
    quizState.users = [...DEFAULT_USERS];
  } else {
    quizState.users = JSON.parse(usersJson);
  }
}

// Session Check
function checkSession() {
  const cachedUser = sessionStorage.getItem('math-quizzer-user');
  if (cachedUser) {
    quizState.currentUser = JSON.parse(cachedUser);
    onUserLogin();
  } else {
    showAuthScreen();
  }
}

// Theme Configuration
function initTheme() {
  const savedTheme = localStorage.getItem('math-quizzer-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
  elements.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('math-quizzer-theme', newTheme);
  updateThemeIcon(newTheme);
}

// Show Setup Screen
function showSetupScreen() {
  elements.homeHeaderBtn.style.display = 'none';
  elements.resultsScreen.classList.remove('active');
  elements.quizScreen.classList.remove('active');
  elements.dashboardScreen.classList.remove('active');
  elements.authScreen.classList.remove('active');
  
  elements.setupScreen.classList.add('active');
  elements.subjectNavBar.style.display = 'flex';
}

// Show Auth Screen
function showAuthScreen() {
  quizState.currentUser = null;
  sessionStorage.removeItem('math-quizzer-user');
  
  elements.userProfileBlock.style.display = 'none';
  elements.homeHeaderBtn.style.display = 'none';
  elements.resultsScreen.classList.remove('active');
  elements.quizScreen.classList.remove('active');
  elements.dashboardScreen.classList.remove('active');
  elements.setupScreen.classList.add('active'); // fallback
  elements.setupScreen.classList.remove('active');
  elements.subjectNavBar.style.display = 'none';
  
  elements.authScreen.classList.add('active');
}

// User Logged In Routine
function onUserLogin() {
  elements.authScreen.classList.remove('active');
  elements.userProfileBlock.style.display = 'flex';
  elements.userNameLabel.textContent = quizState.currentUser.username;
  
  // Set role badge
  elements.userRoleBadge.textContent = quizState.currentUser.role;
  elements.userRoleBadge.className = `user-role-badge ${quizState.currentUser.role.toLowerCase()}`;
  
  // Dashboard Button Visibility
  if (quizState.currentUser.role === 'Teacher' || quizState.currentUser.role === 'Admin') {
    elements.dashboardToggleBtn.style.display = 'inline-block';
  } else {
    elements.dashboardToggleBtn.style.display = 'none';
  }
  
  showSetupScreen();
  renderTopicCheckboxes();
  loadHistory();
}

// Setup Checkboxes
function renderTopicCheckboxes() {
  elements.topicsContainer.innerHTML = '';
  
  if (quizState.currentSubject === 'Math') {
    Object.keys(CURRICULUM).forEach((topic, idx) => {
      const isChecked = idx < 3;
      const label = createCheckboxLabel(topic, TOPIC_DESCRIPTIONS[topic], isChecked);
      elements.topicsContainer.appendChild(label);
    });
  } else {
    Object.keys(ENGLISH_CURRICULUM).forEach((category) => {
      const header = document.createElement('div');
      header.className = 'category-header';
      header.innerHTML = `<span>📌</span> ${category}`;
      elements.topicsContainer.appendChild(header);
      
      const subTopics = ENGLISH_CURRICULUM[category];
      subTopics.forEach((topic) => {
        const isChecked = topic === subTopics[0] && category === 'Writing Strategies';
        const label = createCheckboxLabel(topic, ENGLISH_TOPIC_DESCRIPTIONS[topic], isChecked);
        elements.topicsContainer.appendChild(label);
      });
    });
  }
}

function createCheckboxLabel(topic, description, isChecked) {
  const label = document.createElement('label');
  label.className = `topic-checkbox-label ${isChecked ? 'checked' : ''}`;
  label.innerHTML = `
    <input type="checkbox" value="${topic}" ${isChecked ? 'checked' : ''}>
    <div class="topic-info">
      <span class="topic-name">${topic}</span>
      <span class="topic-desc">${description || ''}</span>
    </div>
  `;
  
  const checkbox = label.querySelector('input');
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      label.classList.add('checked');
    } else {
      label.classList.remove('checked');
    }
    elements.topicErrorMsg.style.display = 'none';
  });
  
  return label;
}

// Event Listeners Setup
function setupEventListeners() {
  // Theme Toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Auth Screen tabs
  elements.tabLoginBtn.addEventListener('click', () => {
    elements.tabLoginBtn.classList.add('active');
    elements.tabSignupBtn.classList.remove('active');
    elements.loginForm.classList.add('active');
    elements.signupForm.style.display = 'none';
  });
  
  elements.tabSignupBtn.addEventListener('click', () => {
    elements.tabSignupBtn.classList.add('active');
    elements.tabLoginBtn.classList.remove('active');
    elements.signupForm.style.display = 'block';
    elements.loginForm.classList.remove('active');
  });

  // Login execution
  elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = elements.loginUsernameInput.value.trim().toLowerCase();
    const password = elements.loginPasswordInput.value.trim();
    
    const user = quizState.users.find(u => u.username.toLowerCase() === username && u.password === password);
    if (user) {
      if (user.role === 'Teacher' && user.status === 'pending') {
        elements.loginErrorMsg.textContent = "Your Teacher account is pending Admin approval.";
        elements.loginErrorMsg.style.display = 'block';
        return;
      }
      elements.loginErrorMsg.style.display = 'none';
      quizState.currentUser = user;
      sessionStorage.setItem('math-quizzer-user', JSON.stringify(user));
      elements.loginUsernameInput.value = '';
      elements.loginPasswordInput.value = '';
      onUserLogin();
    } else {
      elements.loginErrorMsg.textContent = "Invalid username or password";
      elements.loginErrorMsg.style.display = 'block';
    }
  });

  // Signup execution
  elements.signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = elements.signupUsernameInput.value.trim();
    const password = elements.signupPasswordInput.value.trim();
    const role = elements.signupRoleInput.value;
    
    const exists = quizState.users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
      elements.signupSuccessMsg.style.display = 'none';
      elements.signupErrorMsg.style.display = 'block';
    } else {
      elements.signupErrorMsg.style.display = 'none';
      
      const status = role === 'Teacher' ? 'pending' : 'approved';
      const newUser = { username, password, role, status };
      quizState.users.push(newUser);
      localStorage.setItem('math-quizzer-users', JSON.stringify(quizState.users));
      
      elements.signupUsernameInput.value = '';
      elements.signupPasswordInput.value = '';
      
      if (role === 'Teacher') {
        elements.signupSuccessMsg.textContent = "Account registered! Awaiting admin approval before you can log in.";
        elements.signupSuccessMsg.style.display = 'block';
      } else {
        elements.signupSuccessMsg.style.display = 'none';
        quizState.currentUser = newUser;
        sessionStorage.setItem('math-quizzer-user', JSON.stringify(newUser));
        onUserLogin();
      }
    }
  });

  // Guest Log In
  elements.guestLoginBtn.addEventListener('click', () => {
    const guestUser = { username: "Guest Student", role: "Student" };
    quizState.currentUser = guestUser;
    sessionStorage.setItem('math-quizzer-user', JSON.stringify(guestUser));
    onUserLogin();
  });

  // Log Out button
  elements.logoutBtn.addEventListener('click', () => {
    if (elements.quizScreen.classList.contains('active')) {
      const confirmExit = confirm("Are you sure you want to log out? Your active quiz progress will be lost.");
      if (!confirmExit) return;
      clearInterval(quizState.timerInterval);
    }
    showAuthScreen();
  });

  // Dashboard toggle button in header
  elements.dashboardToggleBtn.addEventListener('click', showDashboardScreen);
  elements.closeDashboardBtn.addEventListener('click', showSetupScreen);
  
  // Dashboard Sub-Tab toggling
  elements.dashTabQuestions.addEventListener('click', () => switchDashboardTab('questions'));
  elements.dashTabAnalytics.addEventListener('click', () => switchDashboardTab('analytics'));
  elements.dashTabUsers.addEventListener('click', () => switchDashboardTab('users'));
  
  // Filters in Editor
  elements.filterSubject.addEventListener('change', () => {
    populateEditorTopicDropdown();
    renderQuestionsEditorList();
  });
  elements.filterTopic.addEventListener('change', renderQuestionsEditorList);
  
  // Add question modal controls
  elements.addQuestionBtn.addEventListener('click', () => openQuestionModal());
  elements.closeModalBtn.addEventListener('click', closeQuestionModal);
  elements.cancelModalBtn.addEventListener('click', closeQuestionModal);
  elements.modalSubject.addEventListener('change', populateModalTopicDropdown);
  elements.modalTopic.addEventListener('change', populateModalSublessonDropdown);
  
  elements.questionForm.addEventListener('submit', saveQuestionCMS);
  elements.geminiSuggestBtn.addEventListener('click', geminiSuggestQuestion);
  elements.autoGenerateAddBtn.addEventListener('click', autoGenerateAndAddQuestionCMS);

  // Clear Analytics attempts
  elements.clearAllHistoryBtn.addEventListener('click', clearAllStudentQuizHistory);

  // User Creation form (Admin only)
  elements.createUserForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = elements.createUsernameInput.value.trim();
    const password = elements.createPasswordInput.value.trim();
    const role = elements.createRoleInput.value;

    const exists = quizState.users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
      elements.createUserError.style.display = 'block';
    } else {
      elements.createUserError.style.display = 'none';
      quizState.users.push({ username, password, role });
      localStorage.setItem('math-quizzer-users', JSON.stringify(quizState.users));
      
      elements.createUsernameInput.value = '';
      elements.createPasswordInput.value = '';
      renderUsersTable();
    }
  });

  // Select/Deselect Topics
  elements.selectAllBtn.addEventListener('click', () => {
    document.querySelectorAll('#topics-checkbox-container input').forEach(chk => {
      chk.checked = true;
      chk.parentElement.classList.add('checked');
    });
    elements.topicErrorMsg.style.display = 'none';
  });
  
  elements.deselectAllBtn.addEventListener('click', () => {
    document.querySelectorAll('#topics-checkbox-container input').forEach(chk => {
      chk.checked = false;
      chk.parentElement.classList.remove('checked');
    });
  });

  // Quantity slider & inputs synchronization
  elements.qtySlider.addEventListener('input', () => {
    elements.qtyInput.value = elements.qtySlider.value;
  });

  elements.qtyInput.addEventListener('change', () => {
    let val = parseInt(elements.qtyInput.value);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 100) val = 100;
    elements.qtyInput.value = val;
    elements.qtySlider.value = val;
  });

  // Navigation flow triggers
  elements.startQuizBtn.addEventListener('click', startNewQuiz);
  elements.goSetupBtn.addEventListener('click', showSetupScreen);
  elements.retakeBtn.addEventListener('click', retakeQuiz);
  if (elements.clearHistoryBtn) {
    elements.clearHistoryBtn.addEventListener('click', clearHistory);
  }

  // Subject Switcher Navigation
  const handleSubjectSwitch = (newSubject, activeBtn, inactiveBtn) => {
    if (quizState.currentSubject === newSubject) return;
    
    if (elements.quizScreen.classList.contains('active')) {
      const confirmExit = confirm("Switching subjects will end your current quiz. Do you want to proceed?");
      if (!confirmExit) return;
      clearInterval(quizState.timerInterval);
    }
    
    quizState.currentSubject = newSubject;
    activeBtn.classList.add('active');
    inactiveBtn.classList.remove('active');
    
    showSetupScreen();
    renderTopicCheckboxes();
    elements.topicErrorMsg.style.display = 'none';
  };

  elements.subjectMathBtn.addEventListener('click', () => {
    handleSubjectSwitch('Math', elements.subjectMathBtn, elements.subjectEnglishBtn);
  });

  elements.subjectEnglishBtn.addEventListener('click', () => {
    handleSubjectSwitch('English', elements.subjectEnglishBtn, elements.subjectMathBtn);
  });

  // Home Button in Header
  elements.homeHeaderBtn.addEventListener('click', () => {
    if (elements.quizScreen.classList.contains('active')) {
      const confirmExit = confirm("Are you sure you want to exit the quiz? Your current progress will not be saved.");
      if (!confirmExit) return;
      clearInterval(quizState.timerInterval);
    }
    showSetupScreen();
  });
  
  // Next question navigation
  elements.nextBtn.addEventListener('click', () => {
    if (quizState.currentQuestionIndex < quizState.totalQuestions - 1) {
      quizState.currentQuestionIndex++;
      renderActiveQuestion();
    } else {
      finishQuizSession();
    }
  });
}

// Load Attempts History
function loadHistory() {
  const historyJson = localStorage.getItem('math-quizzer-attempts');
  const allAttempts = historyJson ? JSON.parse(historyJson) : [];
  
  // Filter history to display only attempts taken by current logged-in user
  quizState.history = allAttempts.filter(item => item.student === quizState.currentUser.username);
  renderHistory();
}

// Save attempts history
function saveAttempt(attempt) {
  const historyJson = localStorage.getItem('math-quizzer-attempts');
  const allAttempts = historyJson ? JSON.parse(historyJson) : [];
  
  allAttempts.unshift(attempt);
  localStorage.setItem('math-quizzer-attempts', JSON.stringify(allAttempts));
  
  // Update state filtered history
  quizState.history = allAttempts.filter(item => item.student === quizState.currentUser.username);
  renderHistory();
}

function renderHistory() {
  elements.historyTableBody.innerHTML = '';
  if (quizState.history.length === 0) {
    elements.historyCard.style.display = 'none';
    return;
  }
  
  elements.historyCard.style.display = 'block';
  quizState.history.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <span style="font-size: 0.65rem; display: block; text-transform: uppercase; font-weight: 700; color: var(--primary);">${item.subject || 'Math'}</span>
        <strong>${item.score}/${item.total}</strong> (${item.percent}%)
      </td>
      <td class="topics-cell" title="${item.topics.join(', ')}">${item.topics.join(', ')}</td>
      <td>${formatTimeDisplay(item.elapsedSeconds)}</td>
      <td style="font-size: 0.75rem; color: var(--text-secondary); white-space: nowrap;">${item.date || ''}</td>
    `;
    elements.historyTableBody.appendChild(tr);
  });
}

function clearHistory() {
  const confirmClear = confirm("Are you sure you want to clear your local quiz attempts history?");
  if (!confirmClear) return;
  
  const historyJson = localStorage.getItem('math-quizzer-attempts');
  if (historyJson) {
    const allAttempts = JSON.parse(historyJson);
    const keptAttempts = allAttempts.filter(item => item.student !== quizState.currentUser.username);
    localStorage.setItem('math-quizzer-attempts', JSON.stringify(keptAttempts));
  }
  quizState.history = [];
  renderHistory();
}

// Start Quiz Flow
function startNewQuiz() {
  const checkedBoxes = document.querySelectorAll('#topics-checkbox-container input:checked');
  if (checkedBoxes.length === 0) {
    elements.topicErrorMsg.style.display = 'block';
    elements.setupScreen.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  
  quizState.selectedTopics = Array.from(checkedBoxes).map(chk => chk.value);
  quizState.totalQuestions = parseInt(elements.qtyInput.value);
  
  generateQuestionsSet();
  launchQuizSession();
}

function retakeQuiz() {
  generateQuestionsSet();
  launchQuizSession();
}

function generateQuestionsSet() {
  quizState.questions = [];
  quizState.currentQuestionIndex = 0;
  quizState.score = 0;
  quizState.missedQuestions = [];
  
  const selectedDifficulty = elements.quizDifficultySelect ? elements.quizDifficultySelect.value : 'Medium';
  
  // Filter active question pool from localized db
  let dbPool = quizState.questionsDatabase.filter(q => {
    if (q.subject !== quizState.currentSubject) return false;
    
    // Match difficulty
    const qDiff = q.difficulty || 'Medium';
    if (qDiff !== selectedDifficulty) return false;
    
    // Math checks main topics, English checks subLessons
    if (quizState.currentSubject === 'Math') {
      return quizState.selectedTopics.includes(q.topic);
    } else {
      return quizState.selectedTopics.includes(q.subLesson);
    }
  });

  // Dynamic growth: if pool size is too small, generate on the fly and save to database
  if (dbPool.length < quizState.totalQuestions) {
    const needed = quizState.totalQuestions - dbPool.length;
    for (let i = 0; i < needed; i++) {
      try {
        const newQ = quizState.currentSubject === 'Math'
          ? generateQuizQuestion(quizState.selectedTopics, selectedDifficulty)
          : generateEnglishQuizQuestion(quizState.selectedTopics, selectedDifficulty);
          
        const qObj = {
          id: `${quizState.currentSubject.toLowerCase()}-${Math.random().toString(36).substring(2, 9)}`,
          subject: quizState.currentSubject,
          difficulty: selectedDifficulty,
          topic: newQ.topic,
          subLesson: newQ.subLesson,
          question: newQ.question,
          choices: newQ.choices,
          answer: newQ.answer,
          explanation: newQ.explanation
        };
        
        quizState.questionsDatabase.push(qObj);
        dbPool.push(qObj);
      } catch (e) {
        console.error("Error dynamically adding question to pool", e);
      }
    }
    // Save updated db back to localStorage
    localStorage.setItem('math-quizzer-questions', JSON.stringify(quizState.questionsDatabase));
  }
  
  // Select matching count from the database pool
  const shuffledPool = shuffle(dbPool);
  const selectedSet = shuffledPool.slice(0, quizState.totalQuestions);
  
  // Shuffle option choices dynamically so option letter A is not always correct
  quizState.questions = selectedSet.map(q => {
    return {
      ...q,
      choices: shuffle(q.choices)
    };
  });
}

function launchQuizSession() {
  elements.setupScreen.classList.remove('active');
  elements.resultsScreen.classList.remove('active');
  elements.dashboardScreen.classList.remove('active');
  elements.quizScreen.classList.add('active');
  
  elements.homeHeaderBtn.style.display = 'flex';
  elements.subjectNavBar.style.display = 'none';
  
  quizState.startTime = new Date();
  startTimer();
  renderActiveQuestion();
}

// Timer Logic
function startTimer() {
  if (quizState.timerInterval) clearInterval(quizState.timerInterval);
  elements.timerDisplay.textContent = '00:00';
  
  quizState.timerInterval = setInterval(() => {
    const seconds = Math.floor((new Date() - quizState.startTime) / 1000);
    elements.timerDisplay.textContent = formatTimeDisplay(seconds);
  }, 1000);
}

function formatTimeDisplay(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Render Question Logic
function renderActiveQuestion() {
  const index = quizState.currentQuestionIndex;
  const qty = quizState.totalQuestions;
  const question = quizState.questions[index];
  
  elements.progressText.textContent = `Question ${index + 1} of ${qty}`;
  elements.progressFill.style.width = `${((index) / qty) * 100}%`;
  
  elements.tagTopic.textContent = question.topic;
  elements.tagSublesson.textContent = question.subLesson;
  elements.questionText.innerHTML = question.question;
  
  elements.feedbackPanel.style.display = 'none';
  elements.feedbackPanel.className = 'feedback-panel';
  elements.nextBtn.style.display = 'none';
  
  elements.optionsGrid.innerHTML = '';
  
  const alphabet = ['A', 'B', 'C', 'D'];
  question.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.innerHTML = `
      <span class="option-marker">${alphabet[idx]}</span>
      <span class="option-text-val">${choice}</span>
    `;
    
    btn.addEventListener('click', () => selectAnswer(choice, btn));
    elements.optionsGrid.appendChild(btn);
  });
  
  triggerMathJaxRendering();
}

function triggerMathJaxRendering() {
  if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
    window.MathJax.typesetPromise().catch((err) => console.log('MathJax formatting error: ', err));
  }
}

// Handle Answer Selection
function selectAnswer(selectedChoice, selectedBtn) {
  const question = quizState.questions[quizState.currentQuestionIndex];
  const optionButtons = elements.optionsGrid.querySelectorAll('.option-btn');
  
  optionButtons.forEach(btn => btn.disabled = true);
  
  const isCorrect = selectedChoice === question.answer;
  
  if (isCorrect) {
    selectedBtn.classList.add('correct');
    quizState.score++;
    
    elements.feedbackStatusIcon.textContent = '🎉';
    elements.feedbackStatusTitle.textContent = 'Correct! Excellent job.';
    elements.feedbackPanel.classList.add('correct');
  } else {
    selectedBtn.classList.add('incorrect');
    
    // Highlight correct answer
    optionButtons.forEach(btn => {
      const btnText = btn.querySelector('.option-text-val').textContent;
      if (btnText === question.answer) {
        btn.classList.add('correct-unselected');
      }
    });
    
    elements.feedbackStatusIcon.textContent = '❌';
    elements.feedbackStatusTitle.textContent = 'Incorrect. Let\'s review below:';
    elements.feedbackPanel.classList.add('incorrect');
    
    quizState.missedQuestions.push({
      ...question,
      selectedAnswer: selectedChoice
    });
  }
  
  elements.explanationText.innerHTML = question.explanation;
  elements.feedbackPanel.style.display = 'block';
  elements.nextBtn.style.display = 'inline-block';
  
  triggerMathJaxRendering();
}

// Finish Quiz Session
function finishQuizSession() {
  clearInterval(quizState.timerInterval);
  quizState.endTime = new Date();
  const elapsedSeconds = Math.floor((quizState.endTime - quizState.startTime) / 1000);
  const percent = Math.round((quizState.score / quizState.totalQuestions) * 100);
  
  const attempt = {
    student: quizState.currentUser.username,
    subject: quizState.currentSubject,
    score: quizState.score,
    total: quizState.totalQuestions,
    percent: percent,
    topics: [...quizState.selectedTopics],
    elapsedSeconds: elapsedSeconds,
    date: new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
  };
  saveAttempt(attempt);
  
  renderResultsScreen(attempt);
}

function renderResultsScreen(attempt) {
  elements.quizScreen.classList.remove('active');
  elements.resultsScreen.classList.add('active');
  
  elements.homeHeaderBtn.style.display = 'flex';
  elements.subjectNavBar.style.display = 'none';
  
  elements.scoreFraction.textContent = `${attempt.score} / ${attempt.total}`;
  elements.scorePercent.textContent = `${attempt.percent}%`;
  elements.completionTimeStamp.textContent = `Completed on ${attempt.date}`;
  
  elements.statTime.textContent = formatTimeDisplay(attempt.elapsedSeconds);
  elements.statAccuracy.textContent = `${attempt.percent}%`;
  
  const avgSpeed = Math.round(attempt.elapsedSeconds / attempt.total);
  elements.statAvgSpeed.textContent = `${avgSpeed}s`;
  
  let gradeLetter = 'F';
  let badgeColor = 'hsl(0, 80%, 60%)';
  let message = 'Keep practicing to master these topics!';
  
  if (attempt.percent >= 90) {
    gradeLetter = 'A';
    badgeColor = 'hsl(45, 95%, 50%)';
    message = 'Incredible! You have fully mastered these modules.';
  } else if (attempt.percent >= 80) {
    gradeLetter = 'B';
    badgeColor = 'hsl(200, 20%, 75%)';
    message = 'Great job! You have solid skills across the board.';
  } else if (attempt.percent >= 70) {
    gradeLetter = 'C';
    badgeColor = 'hsl(28, 60%, 55%)';
    message = 'Good effort! A few corrections will solidify your logic.';
  } else if (attempt.percent >= 60) {
    gradeLetter = 'D';
    badgeColor = 'hsl(210, 80%, 55%)';
    message = 'Passed! Review your missed equations below to level up.';
  }
  
  elements.gradeMessage.textContent = message;
  createAnimatedBadge(gradeLetter, badgeColor);
  
  renderReviewPanel();
}

function createAnimatedBadge(grade, color) {
  elements.badgeContainer.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="70" cy="70" r="55" stroke="var(--border)" stroke-width="8" />
      <circle cx="70" cy="70" r="55" stroke="${color}" stroke-width="8" 
              stroke-dasharray="346" stroke-dashoffset="0"
              stroke-linecap="round" style="transform: rotate(-90deg); transform-origin: 50% 50%;" />
      <circle cx="70" cy="70" r="45" fill="var(--surface)" />
      <text x="70" y="80" text-anchor="middle" font-family="'Outfit', sans-serif" font-weight="900" font-size="34" fill="${color}">${grade}</text>
    </svg>
  `;
}

function renderReviewPanel() {
  elements.reviewList.innerHTML = '';
  
  if (quizState.missedQuestions.length === 0) {
    elements.reviewIntro.textContent = "Outstanding work! You answered 100% of the equations correctly.";
    elements.reviewList.innerHTML = `
      <div class="review-congrats-card" style="text-align: center; padding: 2rem; border-radius: 12px; background: var(--success-bg); border: 1px solid var(--success); color: var(--success);">
        <span style="font-size: 3rem; display: block; margin-bottom: 0.5rem;">🏆</span>
        <strong style="font-size: 1.2rem; font-family: 'Outfit', sans-serif;">Mastery Complete!</strong>
        <p style="font-size: 0.9rem; margin-top: 0.5rem; color: var(--text);">You didn't miss a single question. Amazing job!</p>
      </div>
    `;
    return;
  }
  
  elements.reviewIntro.textContent = `Review the ${quizState.missedQuestions.length} item(s) you missed below:`;
  
  const alphabet = ['A', 'B', 'C', 'D'];
  quizState.missedQuestions.forEach((q, idx) => {
    const div = document.createElement('div');
    div.className = 'review-item';
    
    let choicesMarkup = '';
    q.choices.forEach((choice, choiceIdx) => {
      let statusClass = '';
      if (choice === q.answer) {
        statusClass = 'correct';
      } else if (choice === q.selectedAnswer) {
        statusClass = 'incorrect';
      }
      choicesMarkup += `
        <div class="review-choice ${statusClass}">
          <strong>${alphabet[choiceIdx]}.</strong> ${choice}
          ${choice === q.answer ? ' (Correct Answer)' : ''}
          ${choice === q.selectedAnswer ? ' (Your Choice)' : ''}
        </div>
      `;
    });
    
    div.innerHTML = `
      <div class="review-item-meta">
        <span>Question ${idx + 1}</span>
        <span>${q.topic} ➔ ${q.subLesson}</span>
      </div>
      <div class="review-item-title">${q.question}</div>
      <div class="review-choices">
        ${choicesMarkup}
      </div>
      <div class="review-explanation">
        <h4>Detailed Explanation</h4>
        <div class="review-explanation-text">${q.explanation}</div>
      </div>
    `;
    elements.reviewList.appendChild(div);
  });
  
  triggerMathJaxRendering();
}


// ============================================================================
// TEACHER & ADMIN MANAGEMENT DASHBOARD CONTROLLER
// ============================================================================

function showDashboardScreen() {
  if (elements.quizScreen.classList.contains('active')) {
    const confirmExit = confirm("Are you sure you want to navigate to the dashboard? Your active quiz session will close.");
    if (!confirmExit) return;
    clearInterval(quizState.timerInterval);
  }
  
  elements.setupScreen.classList.remove('active');
  elements.resultsScreen.classList.remove('active');
  elements.quizScreen.classList.remove('active');
  elements.authScreen.classList.remove('active');
  
  elements.dashboardScreen.classList.add('active');
  elements.subjectNavBar.style.display = 'none';
  elements.homeHeaderBtn.style.display = 'none';
  
  // Show user management tab ONLY for Admin
  if (quizState.currentUser.role === 'Admin') {
    elements.dashTabUsers.style.display = 'inline-block';
    elements.addQuestionBtn.style.display = 'inline-block';
    elements.autoGenerateAddBtn.style.display = 'inline-block';
  } else if (quizState.currentUser.role === 'Teacher') {
    elements.dashTabUsers.style.display = 'none';
    elements.addQuestionBtn.style.display = 'none';
    elements.autoGenerateAddBtn.style.display = 'inline-block';
  } else {
    elements.dashTabUsers.style.display = 'none';
    elements.addQuestionBtn.style.display = 'none';
    elements.autoGenerateAddBtn.style.display = 'none';
  }
  
  // Switch to default Questions tab
  switchDashboardTab('questions');
}

function switchDashboardTab(tabName) {
  // Toggle active tab header buttons
  elements.dashTabQuestions.classList.toggle('active', tabName === 'questions');
  elements.dashTabAnalytics.classList.toggle('active', tabName === 'analytics');
  elements.dashTabUsers.classList.toggle('active', tabName === 'users');
  
  // Toggle panels
  elements.dashPanelQuestions.classList.toggle('active', tabName === 'questions');
  elements.dashPanelAnalytics.classList.toggle('active', tabName === 'analytics');
  elements.dashPanelUsers.classList.toggle('active', tabName === 'users');
  
  // Render active panel data
  if (tabName === 'questions') {
    populateEditorFilters();
    renderQuestionsEditorList();
  } else if (tabName === 'analytics') {
    renderAnalyticsDashboard();
  } else if (tabName === 'users') {
    renderUsersTable();
  }
}

// 1. QUESTION EDITOR LOGIC
function populateEditorFilters() {
  // Populate Topic dropdown based on selected subject in filter
  populateEditorTopicDropdown();
}

function populateEditorTopicDropdown() {
  const subject = elements.filterSubject.value;
  elements.filterTopic.innerHTML = '<option value="All">All Topics</option>';
  
  if (subject === 'Math') {
    Object.keys(CURRICULUM).forEach(topic => {
      elements.filterTopic.innerHTML += `<option value="${topic}">${topic}</option>`;
    });
  } else if (subject === 'English') {
    Object.keys(ENGLISH_CURRICULUM).forEach(category => {
      elements.filterTopic.innerHTML += `<optgroup label="${category}">`;
      ENGLISH_CURRICULUM[category].forEach(topic => {
        elements.filterTopic.innerHTML += `<option value="${topic}">${topic}</option>`;
      });
      elements.filterTopic.innerHTML += `</optgroup>`;
    });
  }
}

function renderQuestionsEditorList() {
  elements.questionsEditorList.innerHTML = '';
  
  const subjectFilter = elements.filterSubject.value;
  const topicFilter = elements.filterTopic.value;
  
  // Filter questions
  const filtered = quizState.questionsDatabase.filter(q => {
    if (subjectFilter !== 'All' && q.subject !== subjectFilter) return false;
    
    // Topic checking
    if (topicFilter !== 'All') {
      if (q.subject === 'Math') {
        return q.topic === topicFilter;
      } else {
        return q.subLesson === topicFilter;
      }
    }
    return true;
  });
  
  if (filtered.length === 0) {
    elements.questionsEditorList.innerHTML = `
      <div style="text-align:center; padding: 3rem; color: var(--text-secondary); border: 1px dashed var(--border); border-radius: 12px;">
        <span style="font-size: 2.5rem; display:block; margin-bottom: 0.5rem;">🔍</span>
        <strong>No questions match your filter options.</strong>
      </div>
    `;
    return;
  }
  
  filtered.forEach(q => {
    const card = document.createElement('div');
    card.className = 'editor-question-card';
    
    const alphabet = ['A', 'B', 'C', 'D'];
    let choicesMarkup = '';
    q.choices.forEach((choice, idx) => {
      const isCorrect = choice === q.answer;
      choicesMarkup += `
        <div class="editor-choice-item ${isCorrect ? 'correct' : ''}">
          <strong>${alphabet[idx]}.</strong> ${choice} ${isCorrect ? '✓' : ''}
        </div>
      `;
    });
    
    const isAdmin = quizState.currentUser.role === 'Admin';
    const actionsMarkup = isAdmin ? `
        <div class="editor-question-actions">
          <button type="button" class="action-icon-btn edit" title="Edit Question">✏️</button>
          <button type="button" class="action-icon-btn delete" title="Delete Question">🗑️</button>
        </div>
    ` : `<span style="font-size: 0.75rem; color: var(--text-secondary); font-style: italic;">Read-Only Mode</span>`;

    card.innerHTML = `
      <div class="editor-question-meta">
        <div class="editor-question-meta-tags">
          <span class="tag-subject">${q.subject}</span>
          <span class="tag-concept">${q.topic} ➔ ${q.subLesson}</span>
          <span class="tag-concept" style="background: rgba(16, 185, 129, 0.12); color: #10b981; text-transform: uppercase;">${q.difficulty || 'Medium'}</span>
        </div>
        ${actionsMarkup}
      </div>
      <div class="editor-question-prompt">${q.question}</div>
      <div class="editor-question-choices">
        ${choicesMarkup}
      </div>
      <div class="editor-question-explanation">
        <strong>Explanation:</strong> ${q.explanation}
      </div>
    `;
    
    // Attach buttons event listeners if admin
    if (isAdmin) {
      card.querySelector('.edit').addEventListener('click', () => openQuestionModal(q));
      card.querySelector('.delete').addEventListener('click', () => deleteQuestionCMS(q.id));
    }
    
    elements.questionsEditorList.appendChild(card);
  });
  
  triggerMathJaxRendering();
}

// Open Question Modal
function openQuestionModal(questionObj = null) {
  elements.questionForm.reset();
  elements.modalQuestionId.value = '';
  elements.geminiAlert.style.display = 'none';
  
  populateModalTopicDropdown();
  
  if (questionObj) {
    elements.modalTitle.textContent = "Edit Question";
    elements.modalQuestionId.value = questionObj.id;
    elements.modalSubject.value = questionObj.subject;
    elements.modalGrade.value = "7th Grade"; // default fallback
    
    // Trigger topic populate
    populateModalTopicDropdown();
    elements.modalTopic.value = questionObj.topic;
    
    // Trigger sublesson populate
    populateModalSublessonDropdown();
    elements.modalSublesson.value = questionObj.subLesson;
    
    elements.modalPrompt.value = questionObj.question;
    elements.modalChoiceA.value = questionObj.choices[0] || '';
    elements.modalChoiceB.value = questionObj.choices[1] || '';
    elements.modalChoiceC.value = questionObj.choices[2] || '';
    elements.modalChoiceD.value = questionObj.choices[3] || '';
    
    // Map answer back to A/B/C/D key
    const choiceIdx = questionObj.choices.indexOf(questionObj.answer);
    const choiceKey = choiceIdx !== -1 ? ['A', 'B', 'C', 'D'][choiceIdx] : 'A';
    elements.modalCorrectAnswer.value = choiceKey;
    
    elements.modalExplanation.value = questionObj.explanation;
  } else {
    elements.modalTitle.textContent = "Add New Question";
    elements.modalSubject.value = quizState.currentSubject;
    populateModalTopicDropdown();
  }
  
  elements.questionModal.style.display = 'flex';
}

function closeQuestionModal() {
  elements.questionModal.style.display = 'none';
}

// Gemini AI Suggest Question Populator
function geminiSuggestQuestion() {
  const subject = elements.modalSubject.value;
  const topic = elements.modalTopic.value;
  const subLesson = elements.modalSublesson.value;
  
  let generated = null;
  try {
    if (subject === 'Math') {
      generated = generateQuizQuestion([topic]);
    } else {
      generated = generateEnglishQuizQuestion([subLesson]);
    }
  } catch (e) {
    console.error("Gemini suggestion generation failed", e);
  }
  
  if (!generated) {
    showGeminiAlert("Failed to generate suggestion for selected topic.", "error");
    return;
  }
  
  // Populate form fields
  elements.modalPrompt.value = generated.question;
  elements.modalChoiceA.value = generated.choices[0];
  elements.modalChoiceB.value = generated.choices[1];
  elements.modalChoiceC.value = generated.choices[2];
  elements.modalChoiceD.value = generated.choices[3];
  
  // Map correct answer back to selection key
  const choiceIdx = generated.choices.indexOf(generated.answer);
  const choiceKey = choiceIdx !== -1 ? ['A', 'B', 'C', 'D'][choiceIdx] : 'A';
  elements.modalCorrectAnswer.value = choiceKey;
  
  elements.modalExplanation.value = generated.explanation;
  
  showGeminiAlert(`✨ Gemini populated a new ${subject} question!`, "success");
}

function showGeminiAlert(text, type) {
  elements.geminiAlert.textContent = text;
  elements.geminiAlert.className = `gemini-alert-banner ${type}`;
  elements.geminiAlert.style.display = 'block';
  
  setTimeout(() => {
    elements.geminiAlert.style.display = 'none';
  }, 3500);
}

// Auto-Generate and add question to database directly from filters bar selection
function autoGenerateAndAddQuestionCMS() {
  if (quizState.currentUser.role !== 'Admin') {
    alert("Unauthorized: Only Admins can auto-generate questions.");
    return;
  }
  let subject = elements.filterSubject.value;
  let topicFilter = elements.filterTopic.value;
  let difficulty = elements.filterDifficulty.value;
  
  // Resolve Subject
  if (subject === 'All') {
    subject = Math.random() < 0.5 ? 'Math' : 'English';
  }
  
  let topic = '';
  let subLesson = '';
  let generated = null;
  
  try {
    if (subject === 'Math') {
      // Resolve Topic
      if (topicFilter === 'All' || !CURRICULUM[topicFilter]) {
        const topics = Object.keys(CURRICULUM);
        topic = topics[Math.floor(Math.random() * topics.length)];
      } else {
        topic = topicFilter;
      }
      generated = generateQuizQuestion([topic], difficulty);
    } else {
      // Resolve Sub-lesson (English)
      if (topicFilter === 'All') {
        const categories = Object.keys(ENGLISH_CURRICULUM);
        const randCategory = categories[Math.floor(Math.random() * categories.length)];
        const subLessons = ENGLISH_CURRICULUM[randCategory];
        subLesson = subLessons[Math.floor(Math.random() * subLessons.length)];
      } else {
        subLesson = topicFilter;
      }
      generated = generateEnglishQuizQuestion([subLesson], difficulty);
    }
  } catch (e) {
    console.error("Auto generation failed: ", e);
  }
  
  if (!generated) {
    alert("Could not generate a question for the selected filters. Please select a valid topic/sub-lesson.");
    return;
  }
  
  // Create object and save to active questions database
  const qObj = {
    id: `${subject.toLowerCase()}-${Math.random().toString(36).substring(2, 9)}`,
    subject,
    difficulty,
    topic: generated.topic,
    subLesson: generated.subLesson,
    question: generated.question,
    choices: generated.choices,
    answer: generated.answer,
    explanation: generated.explanation
  };
  
  quizState.questionsDatabase.unshift(qObj);
  localStorage.setItem('math-quizzer-questions', JSON.stringify(quizState.questionsDatabase));
  
  // Refresh view
  renderQuestionsEditorList();
  
  // Display success feedback
  showToastNotification(`✨ Auto-generated and added new [${qObj.difficulty}] ${qObj.subject} question for "${qObj.subLesson || qObj.topic}"!`);
}

function showToastNotification(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #fff;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      font-family: 'Outfit', sans-serif;
      font-size: 0.9rem;
      font-weight: 600;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      z-index: 2000;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 3500);
}

// Modal Dropdowns Population
function populateModalTopicDropdown() {
  const subject = elements.modalSubject.value;
  elements.modalTopic.innerHTML = '';
  
  if (subject === 'Math') {
    Object.keys(CURRICULUM).forEach(topic => {
      elements.modalTopic.innerHTML += `<option value="${topic}">${topic}</option>`;
    });
  } else {
    Object.keys(ENGLISH_CURRICULUM).forEach(category => {
      elements.modalTopic.innerHTML += `<option value="${category}">${category}</option>`;
    });
  }
  
  populateModalSublessonDropdown();
}

function populateModalSublessonDropdown() {
  const subject = elements.modalSubject.value;
  const topic = elements.modalTopic.value;
  elements.modalSublesson.innerHTML = '';
  
  if (subject === 'Math') {
    const list = CURRICULUM[topic] || [];
    list.forEach(sub => {
      elements.modalSublesson.innerHTML += `<option value="${sub}">${sub}</option>`;
    });
  } else {
    const list = ENGLISH_CURRICULUM[topic] || [];
    list.forEach(sub => {
      elements.modalSublesson.innerHTML += `<option value="${sub}">${sub}</option>`;
    });
  }
}

// Save Question Action
function saveQuestionCMS(e) {
  e.preventDefault();
  if (quizState.currentUser.role !== 'Admin') {
    alert("Unauthorized: Only Admins can modify questions.");
    return;
  }
  const id = elements.modalQuestionId.value;
  const subject = elements.modalSubject.value;
  const topic = elements.modalTopic.value;
  const subLesson = elements.modalSublesson.value;
  const prompt = elements.modalPrompt.value;
  
  const choices = [
    elements.modalChoiceA.value.trim(),
    elements.modalChoiceB.value.trim(),
    elements.modalChoiceC.value.trim(),
    elements.modalChoiceD.value.trim()
  ];
  
  const corrKey = elements.modalCorrectAnswer.value;
  const answer = corrKey === 'A' ? choices[0] : (corrKey === 'B' ? choices[1] : (corrKey === 'C' ? choices[2] : choices[3]));
  
  const explanation = elements.modalExplanation.value;
  
  if (id) {
    // Edit existing question
    const idx = quizState.questionsDatabase.findIndex(q => q.id === id);
    if (idx !== -1) {
      quizState.questionsDatabase[idx] = {
        id, subject, topic, subLesson, question: prompt, choices, answer, explanation
      };
    }
  } else {
    // Add new question
    const newId = `${subject.toLowerCase()}-${Math.random().toString(36).substring(2, 9)}`;
    quizState.questionsDatabase.push({
      id: newId, subject, topic, subLesson, question: prompt, choices, answer, explanation
    });
  }
  
  localStorage.setItem('math-quizzer-questions', JSON.stringify(quizState.questionsDatabase));
  closeQuestionModal();
  renderQuestionsEditorList();
}

// Delete Question Action
function deleteQuestionCMS(id) {
  if (quizState.currentUser.role !== 'Admin') {
    alert("Unauthorized: Only Admins can delete questions.");
    return;
  }
  const confirmDelete = confirm("Are you sure you want to delete this question from the database?");
  if (!confirmDelete) return;
  
  quizState.questionsDatabase = quizState.questionsDatabase.filter(q => q.id !== id);
  localStorage.setItem('math-quizzer-questions', JSON.stringify(quizState.questionsDatabase));
  renderQuestionsEditorList();
}

// 2. ANALYTICS & LOGS PANEL
function renderAnalyticsDashboard() {
  const historyJson = localStorage.getItem('math-quizzer-attempts');
  const allAttempts = historyJson ? JSON.parse(historyJson) : [];
  
  elements.analyticsTableBody.innerHTML = '';
  
  if (allAttempts.length === 0) {
    elements.metricAvgScore.textContent = '0%';
    elements.metricTotalQuizzes.textContent = '0';
    elements.metricMostMissed.textContent = 'None';
    elements.analyticsTableBody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 2rem;">No student attempts recorded yet.</td>
      </tr>
    `;
    return;
  }
  
  // Calculate average score percentage
  const sumPercent = allAttempts.reduce((sum, item) => sum + item.percent, 0);
  const avg = Math.round(sumPercent / allAttempts.length);
  elements.metricAvgScore.textContent = `${avg}%`;
  
  // Total quizzes count
  elements.metricTotalQuizzes.textContent = allAttempts.length;
  
  // Find most missed topic (from missed questions tally or low scores)
  // Let's count occurrences of low score topics
  const topicCounts = {};
  allAttempts.forEach(item => {
    if (item.percent < 75) {
      item.topics.forEach(t => {
        topicCounts[t] = (topicCounts[t] || 0) + 1;
      });
    }
  });
  
  let mostMissed = 'None';
  let maxMissed = 0;
  Object.keys(topicCounts).forEach(t => {
    if (topicCounts[t] > maxMissed) {
      maxMissed = topicCounts[t];
      mostMissed = t;
    }
  });
  elements.metricMostMissed.textContent = mostMissed;
  
  // Populate attempts log table
  allAttempts.forEach((item, idx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${item.student}</strong></td>
      <td><span class="user-role-badge student">${item.subject}</span></td>
      <td><strong>${item.score}/${item.total}</strong> (${item.percent}%)</td>
      <td title="${item.topics.join(', ')}" style="max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.topics.join(', ')}</td>
      <td>${formatTimeDisplay(item.elapsedSeconds)}</td>
      <td style="font-size: 0.75rem; white-space: nowrap;">${item.date}</td>
      <td>
        <button type="button" class="action-icon-btn delete" title="Clear Attempt Record">🗑️</button>
      </td>
    `;
    
    tr.querySelector('.delete').addEventListener('click', () => deleteSingleAttemptRecord(idx));
    elements.analyticsTableBody.appendChild(tr);
  });
}

function deleteSingleAttemptRecord(index) {
  const confirmDelete = confirm("Are you sure you want to clear this attempt record from logs?");
  if (!confirmDelete) return;
  
  const historyJson = localStorage.getItem('math-quizzer-attempts');
  if (historyJson) {
    const allAttempts = JSON.parse(historyJson);
    allAttempts.splice(index, 1);
    localStorage.setItem('math-quizzer-attempts', JSON.stringify(allAttempts));
  }
  
  renderAnalyticsDashboard();
}

function clearAllStudentQuizHistory() {
  const confirmClear = confirm("Are you sure you want to delete ALL student quiz attempts history from the system?");
  if (!confirmClear) return;
  
  localStorage.removeItem('math-quizzer-attempts');
  renderAnalyticsDashboard();
}

// 3. USER MANAGEMENT PANEL (Admin Only)
function renderUsersTable() {
  elements.usersTableBody.innerHTML = '';
  elements.pendingUsersTableBody.innerHTML = '';
  
  const activeUsers = quizState.users.filter(u => u.status === 'approved' || !u.status);
  const pendingUsers = quizState.users.filter(u => u.status === 'pending');
  
  // Render Pending
  if (pendingUsers.length > 0) {
    elements.pendingApprovalsSection.style.display = 'block';
    pendingUsers.forEach(user => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${user.username}</strong></td>
        <td><span class="user-role-badge ${user.role.toLowerCase()}">${user.role}</span></td>
        <td>
          <div style="display: flex; gap: 0.25rem;">
            <button type="button" class="btn-approve">Approve</button>
            <button type="button" class="btn-reject">Reject</button>
          </div>
        </td>
      `;
      tr.querySelector('.btn-approve').addEventListener('click', () => approveTeacherAccount(user.username));
      tr.querySelector('.btn-reject').addEventListener('click', () => rejectTeacherAccount(user.username));
      elements.pendingUsersTableBody.appendChild(tr);
    });
  } else {
    elements.pendingApprovalsSection.style.display = 'none';
  }
  
  // Render Active
  activeUsers.forEach(user => {
    const tr = document.createElement('tr');
    const isCurrentAdmin = user.username === quizState.currentUser.username;
    
    tr.innerHTML = `
      <td><strong>${user.username}</strong></td>
      <td><span class="user-role-badge ${user.role.toLowerCase()}">${user.role}</span></td>
      <td>
        <button type="button" class="btn-secondary-sm delete-user-btn" style="width: auto; margin-top: 0; padding: 0.3rem 0.6rem; color: var(--error); border-color: var(--error); background: none;" ${isCurrentAdmin ? 'disabled' : ''}>Delete</button>
      </td>
    `;
    
    if (!isCurrentAdmin) {
      tr.querySelector('.delete-user-btn').addEventListener('click', () => deleteUserAccount(user.username));
    }
    
    elements.usersTableBody.appendChild(tr);
  });
}

function approveTeacherAccount(username) {
  const confirmApprove = confirm(`Are you sure you want to APPROVE the teacher account: "${username}"?`);
  if (!confirmApprove) return;
  
  const user = quizState.users.find(u => u.username === username);
  if (user) {
    user.status = 'approved';
    localStorage.setItem('math-quizzer-users', JSON.stringify(quizState.users));
    renderUsersTable();
  }
}

function rejectTeacherAccount(username) {
  const confirmReject = confirm(`Are you sure you want to REJECT and DELETE the pending account request: "${username}"?`);
  if (!confirmReject) return;
  
  quizState.users = quizState.users.filter(u => u.username !== username);
  localStorage.setItem('math-quizzer-users', JSON.stringify(quizState.users));
  renderUsersTable();
}

function deleteUserAccount(username) {
  const confirmDelete = confirm(`Are you sure you want to delete the user account: "${username}"?`);
  if (!confirmDelete) return;
  
  quizState.users = quizState.users.filter(u => u.username !== username);
  localStorage.setItem('math-quizzer-users', JSON.stringify(quizState.users));
  
  renderUsersTable();
}
