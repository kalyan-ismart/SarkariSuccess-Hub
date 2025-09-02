// Application Data
const appData = {
  categories: {
    "Performance Dashboard": {
      color: "#3B82F6",
      icon: "📊",
      tools: [
        {id: "performance-analytics", name: "Performance Analytics", description: "Interactive charts showing score trends and subject performance"},
        {id: "ai-mock-test", name: "AI Mock Test Generator", description: "Create customized mock tests with AI-powered questions"},
        {id: "daily-goals", name: "Daily Goals Tracker", description: "Set and track daily study goals with streak counter"},
        {id: "progress-visualizer", name: "Progress Visualizer", description: "Visual progress tracking with completion percentages"},
        {id: "weak-area-identifier", name: "Weak Area Identifier", description: "Identify and focus on areas needing improvement"},
        {id: "study-streak", name: "Study Streak Counter", description: "Track consecutive study days with motivational badges"}
      ]
    },
    "Study Planning": {
      color: "#10B981", 
      icon: "📅",
      tools: [
        {id: "study-planner", name: "Smart Study Planner", description: "Create personalized study schedules with calendar integration"},
        {id: "exam-schedule", name: "Exam Schedule Tracker", description: "Track important exam dates and deadlines"},
        {id: "syllabus-tracker", name: "Syllabus Progress Tracker", description: "Monitor completion status across all subjects"},
        {id: "time-management", name: "Time Management Tool", description: "Pomodoro timer with break reminders"},
        {id: "goal-setting", name: "Goal Setting Interface", description: "Set SMART goals for exam preparation"},
        {id: "revision-scheduler", name: "Revision Scheduler", description: "Automated revision planning with spaced repetition"},
        {id: "session-logger", name: "Study Session Logger", description: "Track study time and session notes"},
        {id: "performance-forecaster", name: "Performance Forecaster", description: "Predict exam scores based on current performance"}
      ]
    },
    "Practice & Testing": {
      color: "#F59E0B",
      icon: "📝", 
      tools: [
        {id: "quick-quiz", name: "Quick Quiz Generator", description: "Generate instant MCQ practice questions"},
        {id: "mock-simulator", name: "Full Mock Test Simulator", description: "Complete mock tests with real exam environment"},
        {id: "previous-papers", name: "Previous Year Papers", description: "Access categorized database of past exam questions"},
        {id: "speed-test", name: "Speed Test Challenge", description: "Timed question solving for speed improvement"},
        {id: "sectional-tests", name: "Sectional Practice Tests", description: "Subject-wise focused practice sessions"},
        {id: "error-analysis", name: "Error Analysis Tool", description: "Analyze mistakes and get improvement suggestions"},
        {id: "adaptive-testing", name: "Adaptive Testing", description: "Tests that adjust difficulty based on performance"},
        {id: "test-analytics", name: "Test Performance Analytics", description: "Detailed analysis of practice test results"}
      ]
    },
    "Subject Mastery": {
      color: "#8B5CF6",
      icon: "🎓",
      tools: [
        {id: "quant-solver", name: "Quantitative Aptitude Solver", description: "Step-by-step solutions for math problems"},
        {id: "reasoning-solver", name: "Reasoning Problem Solver", description: "Logical reasoning with detailed explanations"},
        {id: "grammar-checker", name: "English Grammar Checker", description: "Real-time grammar checking and corrections"},
        {id: "current-affairs", name: "Current Affairs Digest", description: "Daily current affairs updates with quiz"},
        {id: "gk-database", name: "General Knowledge Database", description: "Comprehensive searchable GK content"},
        {id: "formula-bank", name: "Formula Bank", description: "Quick reference for important formulas"},
        {id: "concept-explainer", name: "Concept Explainer", description: "Visual explanations with diagrams"},
        {id: "vocabulary-builder", name: "Vocabulary Builder", description: "Advanced vocabulary with spaced repetition"}
      ]
    },
    "AI-Powered Tools": {
      color: "#EF4444",
      icon: "🤖",
      tools: [
        {id: "ai-assistant", name: "AI Study Assistant", description: "Conversational AI for study guidance"},
        {id: "question-generator", name: "Smart Question Generator", description: "AI-generated practice questions"},
        {id: "study-recommendations", name: "Personalized Study Recommendations", description: "AI-based study plan suggestions"},
        {id: "doubt-resolver", name: "AI Doubt Resolver", description: "Instant explanations for doubts"},
        {id: "essay-assistant", name: "Essay Writing Assistant", description: "AI-powered essay scoring and feedback"},
        {id: "interview-simulator", name: "Interview Simulator", description: "Practice interviews with AI feedback"},
        {id: "career-guidance", name: "Career Guidance Chatbot", description: "Post-selection career advice"},
        {id: "performance-predictor", name: "Performance Predictor", description: "ML-based exam score prediction"}
      ]
    },
    "Exam-Specific Prep": {
      color: "#06B6D4",
      icon: "🏛️",
      tools: [
        {id: "upsc-hub", name: "UPSC Preparation Hub", description: "Comprehensive UPSC resources and materials"},
        {id: "ssc-toolkit", name: "SSC CGL Toolkit", description: "Specialized SSC CGL preparation tools"},
        {id: "banking-center", name: "Banking Exam Center", description: "Banking sector specific preparation"},
        {id: "railway-resources", name: "Railway Exam Resources", description: "Technical railway exam preparation"},
        {id: "state-psc", name: "State PSC Preparation", description: "State-wise PSC exam resources"},
        {id: "defense-prep", name: "Defense Exam Prep", description: "Military and defense exam preparation"},
        {id: "teaching-resources", name: "Teaching Exam Resources", description: "Education sector job preparation"},
        {id: "police-prep", name: "Police Exam Preparation", description: "Law enforcement exam resources"}
      ]
    }
  },
  sampleData: {
    performanceData: {
      scoreTrend: [
        {month: "Jan", score: 65},
        {month: "Feb", score: 72},
        {month: "Mar", score: 68},
        {month: "Apr", score: 75},
        {month: "May", score: 82},
        {month: "Jun", score: 78}
      ],
      subjectScores: {
        "Mathematics": 85,
        "English": 78,
        "Reasoning": 82,
        "General Knowledge": 75
      }
    },
    examDates: [
      {exam: "SSC CGL Tier-1", date: "2025-09-15", status: "upcoming"},
      {exam: "IBPS PO Prelims", date: "2025-10-12", status: "upcoming"},
      {exam: "UPSC Prelims", date: "2025-05-25", status: "upcoming"}
    ],
    dailyGoals: {
      completed: 3,
      total: 5,
      streak: 7
    }
  }
};

// Sample Questions for Quiz
const sampleQuestions = [
  {
    id: 1,
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    correct: 1,
    subject: "General Knowledge"
  },
  {
    id: 2,
    question: "If 25% of a number is 40, what is the number?",
    options: ["120", "140", "160", "180"],
    correct: 2,
    subject: "Mathematics"
  },
  {
    id: 3,
    question: "Which of the following is a synonym of 'Abundant'?",
    options: ["Scarce", "Plentiful", "Limited", "Rare"],
    correct: 1,
    subject: "English"
  }
];

// Application State
let currentState = {
  activeCategory: null,
  activeTool: null,
  currentQuiz: null,
  quizProgress: 0,
  theme: 'light',
  userProgress: {
    streak: 7,
    goalsCompleted: 3,
    totalGoals: 5,
    averageScore: 78
  }
};

// DOM Elements
let sidebar, mainContent, welcomeSection, categoriesSection, toolInterface, modal, toastContainer;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  sidebar = document.getElementById('sidebar');
  mainContent = document.getElementById('mainContent');
  welcomeSection = document.getElementById('welcomeSection');
  categoriesSection = document.getElementById('categoriesSection');
  toolInterface = document.getElementById('toolInterface');
  modal = document.getElementById('modal');
  toastContainer = document.getElementById('toastContainer');

  // Ensure modal is hidden on load
  if (modal) {
    modal.classList.add('hidden');
  }

  // Initialize app
  initializeApp();
  setupEventListeners();
  loadUserProgress();
});

function initializeApp() {
  renderCategories();
  updateQuickStats();
  setupTheme();
}

function setupEventListeners() {
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Search functionality - Fix the search input
  const searchBtn = document.getElementById('searchBtn');
  const searchInput = document.getElementById('searchInput');
  
  if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
  }
  
  if (searchInput) {
    // Ensure search input is properly functional
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
    
    // Add input event to ensure typing works
    searchInput.addEventListener('input', function(e) {
      // This ensures the input is working properly
      console.log('Search input:', e.target.value);
    });
  }
  
  // Modal close
  const closeModal = document.getElementById('closeModal');
  if (closeModal) {
    closeModal.addEventListener('click', closeModalHandler);
  }
  
  // Sidebar close
  const closeSidebar = document.getElementById('closeSidebar');
  if (closeSidebar) {
    closeSidebar.addEventListener('click', closeSidebarHandler);
  }
  
  // Back to category
  const backToCategory = document.getElementById('backToCategory');
  if (backToCategory) {
    backToCategory.addEventListener('click', backToCategoryHandler);
  }
  
  // Click outside modal to close
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeModalHandler();
      }
    });
  }
}

function renderCategories() {
  const categoriesGrid = document.getElementById('categoriesGrid');
  if (!categoriesGrid) return;
  
  categoriesGrid.innerHTML = '';
  
  Object.entries(appData.categories).forEach(([categoryName, categoryData]) => {
    const categoryCard = document.createElement('div');
    categoryCard.className = 'category-card';
    categoryCard.style.setProperty('--category-color', categoryData.color);
    
    categoryCard.innerHTML = `
      <div class="category-header">
        <div class="category-icon">${categoryData.icon}</div>
        <h3 class="category-title">${categoryName}</h3>
      </div>
      <p class="category-description">Comprehensive tools for ${categoryName.toLowerCase()}</p>
      <div class="tools-count">${categoryData.tools.length} Tools Available</div>
    `;
    
    categoryCard.addEventListener('click', () => selectCategory(categoryName));
    categoriesGrid.appendChild(categoryCard);
  });
}

function selectCategory(categoryName) {
  currentState.activeCategory = categoryName;
  showSidebar();
  renderCategoryTools(categoryName);
  hideWelcome();
  
  showToast(`Selected ${categoryName}`, 'info');
}

function showSidebar() {
  if (sidebar) {
    sidebar.classList.remove('hidden');
    sidebar.classList.add('active');
  }
}

function closeSidebarHandler() {
  if (sidebar) {
    sidebar.classList.add('hidden');
    sidebar.classList.remove('active');
  }
}

function hideWelcome() {
  if (welcomeSection) {
    welcomeSection.classList.add('hidden');
  }
  if (categoriesSection) {
    categoriesSection.classList.add('hidden');
  }
}

function showWelcome() {
  if (welcomeSection) {
    welcomeSection.classList.remove('hidden');
  }
  if (categoriesSection) {
    categoriesSection.classList.remove('hidden');
  }
  if (toolInterface) {
    toolInterface.classList.add('hidden');
  }
}

function renderCategoryTools(categoryName) {
  if (!appData.categories[categoryName]) return;
  
  const category = appData.categories[categoryName];
  const sidebarTitle = document.getElementById('sidebarTitle');
  const sidebarContent = document.getElementById('sidebarContent');
  
  if (sidebarTitle) {
    sidebarTitle.textContent = categoryName;
  }
  
  if (sidebarContent) {
    sidebarContent.innerHTML = '';
    
    category.tools.forEach(tool => {
      const toolItem = document.createElement('div');
      toolItem.className = 'tool-item';
      toolItem.innerHTML = `
        <div class="tool-name">${tool.name}</div>
        <div class="tool-description">${tool.description}</div>
      `;
      
      toolItem.addEventListener('click', (e) => {
        selectTool(tool, e.currentTarget);
      });
      sidebarContent.appendChild(toolItem);
    });
  }
}

function selectTool(tool, toolElement) {
  currentState.activeTool = tool;
  renderToolInterface(tool);
  
  // Update active state
  document.querySelectorAll('.tool-item').forEach(item => item.classList.remove('active'));
  if (toolElement) {
    toolElement.classList.add('active');
  }
  
  showToast(`Opened ${tool.name}`, 'success');
}

function renderToolInterface(tool) {
  if (!toolInterface) return;
  
  toolInterface.classList.remove('hidden');
  
  const toolTitle = document.getElementById('toolTitle');
  if (toolTitle) {
    toolTitle.textContent = tool.name;
  }
  
  const toolContent = document.getElementById('toolContent');
  if (!toolContent) return;
  
  // Generate tool-specific content
  switch(tool.id) {
    case 'performance-analytics':
      toolContent.innerHTML = createPerformanceAnalytics();
      setTimeout(() => renderCharts(), 100);
      break;
    case 'quick-quiz':
      toolContent.innerHTML = createQuizInterface();
      setTimeout(() => initializeQuiz(), 100);
      break;
    case 'daily-goals':
      toolContent.innerHTML = createGoalsTracker();
      break;
    case 'exam-schedule':
      toolContent.innerHTML = createExamSchedule();
      break;
    case 'ai-assistant':
      toolContent.innerHTML = createAIAssistant();
      setTimeout(() => setupChatInput(), 100);
      break;
    default:
      toolContent.innerHTML = createGenericTool(tool);
  }
}

function createPerformanceAnalytics() {
  return `
    <div class="analytics-grid">
      <div class="analytics-card">
        <h4>📈 Score Trend</h4>
        <div class="chart-container">
          <canvas id="scoreTrendChart"></canvas>
        </div>
      </div>
      <div class="analytics-card">
        <h4>📊 Subject Performance</h4>
        <div class="chart-container">
          <canvas id="subjectChart"></canvas>
        </div>
      </div>
    </div>
    <div class="analytics-summary">
      <h4>Performance Summary</h4>
      <div class="grid grid-3 gap-16">
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-info">
            <h4>Best Subject</h4>
            <p>Mathematics (85%)</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📈</div>
          <div class="stat-info">
            <h4>Improvement</h4>
            <p>+13% this month</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏆</div>
          <div class="stat-info">
            <h4>Rank</h4>
            <p>Top 15%</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function createQuizInterface() {
  return `
    <div class="quiz-container">
      <div class="quiz-header">
        <div class="quiz-progress">
          <span>Question <span id="currentQuestion">1</span> of <span id="totalQuestions">3</span></span>
          <div class="progress-bar">
            <div class="progress-fill" id="progressFill" style="width: 33.33%"></div>
          </div>
        </div>
        <div class="quiz-timer">
          <span id="timer">15:00</span>
        </div>
      </div>
      <div id="questionContainer">
        <!-- Question will be loaded here -->
      </div>
      <div class="quiz-actions">
        <button id="prevBtn" class="btn btn--secondary" disabled>Previous</button>
        <button id="nextBtn" class="btn btn--primary">Next</button>
        <button id="submitQuiz" class="btn btn--primary hidden">Submit Quiz</button>
      </div>
    </div>
  `;
}

function createGoalsTracker() {
  return `
    <div class="goals-tracker">
      <div class="goals-header">
        <h3>Daily Study Goals</h3>
        <button class="btn btn--primary" onclick="openModalHandler('Add New Goal', createGoalForm())">Add Goal</button>
      </div>
      <div class="goals-list">
        <div class="goal-item completed">
          <div class="goal-checkbox">✅</div>
          <div class="goal-content">
            <h4>Complete 2 Mock Tests</h4>
            <p>Practice tests for quantitative aptitude</p>
          </div>
        </div>
        <div class="goal-item completed">
          <div class="goal-checkbox">✅</div>
          <div class="goal-content">
            <h4>Read Current Affairs</h4>
            <p>Daily current affairs for 30 minutes</p>
          </div>
        </div>
        <div class="goal-item completed">
          <div class="goal-checkbox">✅</div>
          <div class="goal-content">
            <h4>Vocabulary Practice</h4>
            <p>Learn 10 new words with meanings</p>
          </div>
        </div>
        <div class="goal-item">
          <div class="goal-checkbox">⭕</div>
          <div class="goal-content">
            <h4>Reasoning Practice</h4>
            <p>Solve 20 reasoning questions</p>
          </div>
        </div>
        <div class="goal-item">
          <div class="goal-checkbox">⭕</div>
          <div class="goal-content">
            <h4>Essay Writing</h4>
            <p>Write one practice essay</p>
          </div>
        </div>
      </div>
      <div class="goals-summary">
        <div class="streak-info">
          <h4>🔥 Current Streak: ${currentState.userProgress.streak} days</h4>
          <p>Keep it up! You're doing great!</p>
        </div>
      </div>
    </div>
  `;
}

function createExamSchedule() {
  return `
    <div class="exam-schedule">
      <h3>Upcoming Exam Dates</h3>
      <div class="exam-list">
        ${appData.sampleData.examDates.map(exam => `
          <div class="exam-item">
            <div class="exam-date">
              <span class="date">${formatDate(exam.date)}</span>
              <span class="days-left">${getDaysLeft(exam.date)} days left</span>
            </div>
            <div class="exam-info">
              <h4>${exam.exam}</h4>
              <span class="status status--info">${exam.status}</span>
            </div>
            <button class="btn btn--outline" onclick="showToast('Reminder set successfully!', 'success')">Set Reminder</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function createAIAssistant() {
  return `
    <div class="ai-assistant">
      <div class="chat-container">
        <div class="chat-messages" id="chatMessages">
          <div class="ai-message">
            <div class="message-avatar">🤖</div>
            <div class="message-content">
              <p>Hello! I'm your AI Study Assistant. How can I help you today?</p>
              <div class="message-suggestions">
                <button class="suggestion-btn" onclick="sendMessage('Create a study plan for SSC CGL')">Create study plan</button>
                <button class="suggestion-btn" onclick="sendMessage('Explain quantitative aptitude concepts')">Explain concepts</button>
                <button class="suggestion-btn" onclick="sendMessage('Suggest practice tests')">Practice tests</button>
              </div>
            </div>
          </div>
        </div>
        <div class="chat-input">
          <input type="text" id="chatInput" placeholder="Ask me anything about your exam preparation...">
          <button id="sendBtn" class="btn btn--primary">Send</button>
        </div>
      </div>
    </div>
  `;
}

function createGenericTool(tool) {
  return `
    <div class="generic-tool">
      <div class="tool-info">
        <h3>${tool.name}</h3>
        <p>${tool.description}</p>
      </div>
      <div class="tool-features">
        <h4>Key Features:</h4>
        <ul>
          <li>Interactive interface for enhanced learning</li>
          <li>Progress tracking and analytics</li>
          <li>Personalized recommendations</li>
          <li>Real-time feedback and scoring</li>
        </ul>
      </div>
      <div class="tool-actions">
        <button class="btn btn--primary" onclick="showToast('Feature coming soon!', 'info')">Start Using Tool</button>
        <button class="btn btn--secondary" onclick="showToast('Help documentation loaded', 'info')">View Help</button>
      </div>
    </div>
  `;
}

function renderCharts() {
  // Score Trend Chart
  const scoreTrendCtx = document.getElementById('scoreTrendChart')?.getContext('2d');
  if (scoreTrendCtx) {
    new Chart(scoreTrendCtx, {
      type: 'line',
      data: {
        labels: appData.sampleData.performanceData.scoreTrend.map(item => item.month),
        datasets: [{
          label: 'Score Trend',
          data: appData.sampleData.performanceData.scoreTrend.map(item => item.score),
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        }
      }
    });
  }

  // Subject Performance Chart
  const subjectCtx = document.getElementById('subjectChart')?.getContext('2d');
  if (subjectCtx) {
    new Chart(subjectCtx, {
      type: 'doughnut',
      data: {
        labels: Object.keys(appData.sampleData.performanceData.subjectScores),
        datasets: [{
          data: Object.values(appData.sampleData.performanceData.subjectScores),
          backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }
}

function initializeQuiz() {
  currentState.currentQuiz = {
    questions: [...sampleQuestions],
    currentIndex: 0,
    answers: {},
    timeLeft: 900 // 15 minutes
  };
  
  renderCurrentQuestion();
  startQuizTimer();
  setupQuizEventListeners();
}

function renderCurrentQuestion() {
  const quiz = currentState.currentQuiz;
  if (!quiz) return;
  
  const question = quiz.questions[quiz.currentIndex];
  const container = document.getElementById('questionContainer');
  
  if (!container) return;
  
  container.innerHTML = `
    <div class="question-card">
      <div class="question-text">${question.question}</div>
      <div class="options-grid">
        ${question.options.map((option, index) => `
          <div class="option" data-option="${index}">
            <span class="option-letter">${String.fromCharCode(65 + index)}.</span>
            <span class="option-text">${option}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  // Update progress
  const currentQuestionEl = document.getElementById('currentQuestion');
  const totalQuestionsEl = document.getElementById('totalQuestions');
  const progressFillEl = document.getElementById('progressFill');
  
  if (currentQuestionEl) currentQuestionEl.textContent = quiz.currentIndex + 1;
  if (totalQuestionsEl) totalQuestionsEl.textContent = quiz.questions.length;
  if (progressFillEl) progressFillEl.style.width = `${((quiz.currentIndex + 1) / quiz.questions.length) * 100}%`;
  
  // Add option click listeners
  document.querySelectorAll('.option').forEach(option => {
    option.addEventListener('click', selectOption);
  });
  
  // Update navigation buttons
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitQuiz');
  
  if (prevBtn) prevBtn.disabled = quiz.currentIndex === 0;
  if (nextBtn) nextBtn.classList.toggle('hidden', quiz.currentIndex === quiz.questions.length - 1);
  if (submitBtn) submitBtn.classList.toggle('hidden', quiz.currentIndex !== quiz.questions.length - 1);
}

function selectOption(event) {
  const option = event.currentTarget;
  const optionIndex = parseInt(option.dataset.option);
  const quiz = currentState.currentQuiz;
  
  if (!quiz) return;
  
  // Remove previous selection
  document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
  
  // Add selection
  option.classList.add('selected');
  
  // Store answer
  quiz.answers[quiz.currentIndex] = optionIndex;
}

function setupQuizEventListeners() {
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const submitBtn = document.getElementById('submitQuiz');
  
  if (nextBtn) {
    nextBtn.addEventListener('click', nextQuestion);
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', prevQuestion);
  }
  if (submitBtn) {
    submitBtn.addEventListener('click', submitQuiz);
  }
}

function nextQuestion() {
  const quiz = currentState.currentQuiz;
  if (quiz && quiz.currentIndex < quiz.questions.length - 1) {
    quiz.currentIndex++;
    renderCurrentQuestion();
  }
}

function prevQuestion() {
  const quiz = currentState.currentQuiz;
  if (quiz && quiz.currentIndex > 0) {
    quiz.currentIndex--;
    renderCurrentQuestion();
  }
}

function submitQuiz() {
  const quiz = currentState.currentQuiz;
  if (!quiz) return;
  
  let correct = 0;
  
  quiz.questions.forEach((question, index) => {
    if (quiz.answers[index] === question.correct) {
      correct++;
    }
  });
  
  const score = Math.round((correct / quiz.questions.length) * 100);
  
  openModalHandler('Quiz Results', `
    <div class="quiz-results">
      <div class="score-display">
        <h2>${score}%</h2>
        <p>You scored ${correct} out of ${quiz.questions.length}</p>
      </div>
      <div class="results-breakdown">
        <h4>Performance Breakdown:</h4>
        <div class="subject-scores">
          <div class="subject-score">
            <span>Correct Answers:</span>
            <span class="score-value">${correct}</span>
          </div>
          <div class="subject-score">
            <span>Wrong Answers:</span>
            <span class="score-value">${quiz.questions.length - correct}</span>
          </div>
          <div class="subject-score">
            <span>Accuracy:</span>
            <span class="score-value">${score}%</span>
          </div>
        </div>
      </div>
      <div class="results-actions">
        <button class="btn btn--primary" onclick="closeModalHandler(); setTimeout(initializeQuiz, 100)">Retake Quiz</button>
        <button class="btn btn--secondary" onclick="closeModalHandler()">Close</button>
      </div>
    </div>
  `);
  
  showToast(`Quiz completed! Score: ${score}%`, score >= 70 ? 'success' : 'info');
}

function startQuizTimer() {
  const timer = setInterval(() => {
    const quiz = currentState.currentQuiz;
    if (!quiz) {
      clearInterval(timer);
      return;
    }
    
    if (quiz.timeLeft <= 0) {
      clearInterval(timer);
      submitQuiz();
      return;
    }
    
    quiz.timeLeft--;
    const minutes = Math.floor(quiz.timeLeft / 60);
    const seconds = quiz.timeLeft % 60;
    const timerEl = document.getElementById('timer');
    if (timerEl) {
      timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
  }, 1000);
}

function setupChatInput() {
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');
  
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const input = document.getElementById('chatInput');
      if (input && input.value.trim()) {
        sendMessage(input.value.trim());
        input.value = '';
      }
    });
  }
  
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && chatInput.value.trim()) {
        sendMessage(chatInput.value.trim());
        chatInput.value = '';
      }
    });
  }
}

function backToCategoryHandler() {
  if (toolInterface) {
    toolInterface.classList.add('hidden');
  }
  showWelcome();
  closeSidebarHandler();
  currentState.activeTool = null;
}

function performSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;
  
  const query = searchInput.value.toLowerCase().trim();
  if (!query) {
    showToast('Please enter a search term', 'info');
    return;
  }
  
  const results = [];
  
  Object.entries(appData.categories).forEach(([categoryName, categoryData]) => {
    categoryData.tools.forEach(tool => {
      if (tool.name.toLowerCase().includes(query) || tool.description.toLowerCase().includes(query)) {
        results.push({
          category: categoryName,
          tool: tool
        });
      }
    });
  });
  
  if (results.length > 0) {
    const firstResult = results[0];
    selectCategory(firstResult.category);
    setTimeout(() => {
      // Find the tool element and select it
      const toolElements = document.querySelectorAll('.tool-item');
      toolElements.forEach(element => {
        const toolName = element.querySelector('.tool-name');
        if (toolName && toolName.textContent === firstResult.tool.name) {
          selectTool(firstResult.tool, element);
        }
      });
    }, 300);
    showToast(`Found ${results.length} result(s) for "${query}"`, 'success');
    searchInput.value = ''; // Clear search
  } else {
    showToast(`No results found for "${query}"`, 'info');
  }
}

function toggleTheme() {
  currentState.theme = currentState.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-color-scheme', currentState.theme);
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.textContent = currentState.theme === 'light' ? '🌙' : '☀️';
  }
  showToast(`Switched to ${currentState.theme} theme`, 'info');
}

function setupTheme() {
  // Check system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    currentState.theme = 'dark';
    document.documentElement.setAttribute('data-color-scheme', 'dark');
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.textContent = '☀️';
    }
  }
}

function openModalHandler(title, content) {
  if (!modal) return;
  
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  
  if (modalTitle) modalTitle.textContent = title;
  if (modalBody) modalBody.innerHTML = content;
  
  modal.classList.remove('hidden');
}

function closeModalHandler() {
  if (modal) {
    modal.classList.add('hidden');
  }
}

function showToast(message, type = 'info') {
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  }, 3000);
}

function updateQuickStats() {
  const streakCount = document.getElementById('streakCount');
  const goalsCompleted = document.getElementById('goalsCompleted');
  const avgScore = document.getElementById('avgScore');
  
  if (streakCount) streakCount.textContent = `${currentState.userProgress.streak} days`;
  if (goalsCompleted) goalsCompleted.textContent = `${currentState.userProgress.goalsCompleted}/${currentState.userProgress.totalGoals}`;
  if (avgScore) avgScore.textContent = `${currentState.userProgress.averageScore}%`;
}

function loadUserProgress() {
  // Simulate loading user progress
  setTimeout(() => {
    showToast('Welcome back! Your progress has been loaded.', 'success');
  }, 1000);
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
}

function getDaysLeft(dateString) {
  const examDate = new Date(dateString);
  const today = new Date();
  const diffTime = examDate - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function createGoalForm() {
  return `
    <form class="goal-form" onsubmit="handleGoalSubmit(event)">
      <div class="form-group">
        <label class="form-label">Goal Title</label>
        <input type="text" class="form-control" placeholder="Enter your goal" required>
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-control" placeholder="Describe your goal"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Category</label>
        <select class="form-control">
          <option>Study Sessions</option>
          <option>Practice Tests</option>
          <option>Reading</option>
          <option>Revision</option>
        </select>
      </div>
      <div class="form-actions">
        <button type="submit" class="btn btn--primary">Add Goal</button>
        <button type="button" class="btn btn--secondary" onclick="closeModalHandler()">Cancel</button>
      </div>
    </form>
  `;
}

function handleGoalSubmit(event) {
  event.preventDefault();
  showToast('Goal added successfully!', 'success');
  closeModalHandler();
}

function sendMessage(message) {
  const chatMessages = document.getElementById('chatMessages');
  if (!chatMessages) return;
  
  // Add user message
  const userMessage = document.createElement('div');
  userMessage.className = 'user-message';
  userMessage.innerHTML = `
    <div class="message-content">
      <p>${message}</p>
    </div>
    <div class="message-avatar">👤</div>
  `;
  chatMessages.appendChild(userMessage);
  
  // Simulate AI response
  setTimeout(() => {
    const aiMessage = document.createElement('div');
    aiMessage.className = 'ai-message';
    aiMessage.innerHTML = `
      <div class="message-avatar">🤖</div>
      <div class="message-content">
        <p>I understand you want help with "${message}". Here's what I recommend:</p>
        <ul>
          <li>Start with a structured approach</li>
          <li>Focus on your weak areas first</li>
          <li>Practice regularly with mock tests</li>
          <li>Track your progress consistently</li>
        </ul>
      </div>
    `;
    chatMessages.appendChild(aiMessage);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000);
  
  chatMessages.scrollTop = chatMessages.scrollHeight;
}