/* =========================================
   STUDY AI
   Main JavaScript
========================================= */


/* =========================================
   USER DATA
========================================= */

let userName =
    localStorage.getItem("studyAIUserName") || "Student";


let appData = JSON.parse(
    localStorage.getItem("studyAIData")
) || {

    notes: [],

    quizResults: [],

    studyMinutes: 0,

    streak: 1

};


function saveData() {

    localStorage.setItem(
        "studyAIData",
        JSON.stringify(appData)
    );

}


/* =========================================
   MODULE DATA
========================================= */

const modules = [

    {
        id: "ai",
        name: "Artificial Intelligence",
        icon: "✦",
        description:
            "Explore AI concepts, machine learning and generative AI.",
        topics: [
            "Introduction to AI",
            "Machine Learning",
            "Supervised Learning",
            "Unsupervised Learning",
            "Neural Networks",
            "Deep Learning",
            "Natural Language Processing",
            "Computer Vision",
            "Generative AI",
            "Large Language Models"
        ]
    },

    {
        id: "cybersecurity",
        name: "Cybersecurity",
        icon: "🔐",
        description:
            "Learn how systems, networks and data are protected.",
        topics: [
            "Cybersecurity Fundamentals",
            "Network Security",
            "Encryption",
            "Authentication",
            "Access Control",
            "Malware",
            "Phishing",
            "Firewalls",
            "Cyber Threats",
            "Incident Response"
        ]
    },

    {
        id: "data",
        name: "Data Science",
        icon: "📊",
        description:
            "Learn how data is collected, analysed and visualised.",
        topics: [
            "Introduction to Data Science",
            "Statistics",
            "Data Cleaning",
            "Python for Data",
            "Pandas",
            "NumPy",
            "Data Visualisation",
            "Matplotlib",
            "Data Analysis",
            "Machine Learning"
        ]
    },

    {
        id: "sql",
        name: "SQL & Databases",
        icon: "🗄️",
        description:
            "Learn databases, queries, relationships and SQL.",
        topics: [
            "Database Fundamentals",
            "SELECT Statements",
            "WHERE Clauses",
            "ORDER BY",
            "GROUP BY",
            "Aggregate Functions",
            "INNER JOIN",
            "LEFT JOIN",
            "Subqueries",
            "Database Normalisation"
        ]
    },

    {
        id: "web",
        name: "Web Development",
        icon: "🌐",
        description:
            "Build modern websites using front-end technologies.",
        topics: [
            "HTML",
            "CSS",
            "Responsive Design",
            "JavaScript",
            "DOM Manipulation",
            "APIs",
            "Accessibility",
            "Web Performance",
            "Git & GitHub",
            "Web Security"
        ]
    },

    {
        id: "ux",
        name: "UX/UI Design",
        icon: "🎨",
        description:
            "Learn user research, wireframing and interface design.",
        topics: [
            "UX Fundamentals",
            "User Research",
            "Personas",
            "User Journeys",
            "Information Architecture",
            "Wireframing",
            "Prototyping",
            "UI Design",
            "Usability Testing",
            "Accessibility"
        ]
    },

    {
        id: "python",
        name: "Python",
        icon: "🐍",
        description:
            "Learn Python programming from fundamentals to advanced concepts.",
        topics: [
            "Python Fundamentals",
            "Variables",
            "Conditionals",
            "Loops",
            "Functions",
            "Lists & Dictionaries",
            "Object-Oriented Programming",
            "File Handling",
            "APIs",
            "Python Libraries"
        ]
    },

    {
        id: "cloud",
        name: "Cloud Computing",
        icon: "☁️",
        description:
            "Explore cloud platforms, infrastructure and modern deployment.",
        topics: [
            "Cloud Fundamentals",
            "IaaS",
            "PaaS",
            "SaaS",
            "AWS",
            "Azure",
            "Cloud Security",
            "Containers",
            "Virtualisation",
            "Cloud Architecture"
        ]
    }

];


/* =========================================
   QUIZ DATA
========================================= */

const quizzes = [

    {
        id: "ai-basics",
        module: "Artificial Intelligence",
        icon: "✦",
        title: "AI Fundamentals",
        description:
            "Test your understanding of artificial intelligence.",
        questions: [

            {
                question: "What does AI stand for?",
                options: [
                    "Automated Internet",
                    "Artificial Intelligence",
                    "Advanced Information",
                    "Automated Intelligence"
                ],
                answer: 1
            },

            {
                question: "What is machine learning?",
                options: [
                    "A programming language",
                    "A type of hardware",
                    "A method where systems learn from data",
                    "A database system"
                ],
                answer: 2
            },

            {
                question: "What is supervised learning?",
                options: [
                    "Learning without data",
                    "Learning from labelled data",
                    "Learning from hardware",
                    "Learning without algorithms"
                ],
                answer: 1
            },

            {
                question: "Which is an example of generative AI?",
                options: [
                    "A calculator",
                    "A text generation model",
                    "A keyboard",
                    "A database"
                ],
                answer: 1
            },

            {
                question: "What is NLP?",
                options: [
                    "Network Learning Protocol",
                    "Natural Language Processing",
                    "New Learning Platform",
                    "Neural Logic Programming"
                ],
                answer: 1
            }

        ]
    },


    {
        id: "cyber-basics",
        module: "Cybersecurity",
        icon: "🔐",
        title: "Cybersecurity Fundamentals",
        description:
            "Test your knowledge of security concepts.",
        questions: [

            {
                question: "What does encryption do?",
                options: [
                    "Deletes data",
                    "Compresses data",
                    "Protects data by transforming it",
                    "Duplicates data"
                ],
                answer: 2
            },

            {
                question: "What is phishing?",
                options: [
                    "A programming language",
                    "A social engineering attack",
                    "A database",
                    "A firewall"
                ],
                answer: 1
            },

            {
                question: "What is authentication?",
                options: [
                    "Verifying identity",
                    "Deleting accounts",
                    "Compressing files",
                    "Creating malware"
                ],
                answer: 0
            },

            {
                question: "Which is a strong password practice?",
                options: [
                    "Using your birthday",
                    "Using password123",
                    "Using a unique long password",
                    "Using your name"
                ],
                answer: 2
            },

            {
                question: "What does a firewall help protect?",
                options: [
                    "Network traffic",
                    "Keyboard keys",
                    "Screen brightness",
                    "Document formatting"
                ],
                answer: 0
            }

        ]
    },


    {
        id: "data-basics",
        module: "Data Science",
        icon: "📊",
        title: "Data Science Basics",
        description:
            "Test your knowledge of data analysis concepts.",
        questions: [

            {
                question: "What is data cleaning?",
                options: [
                    "Deleting all data",
                    "Fixing inaccurate or inconsistent data",
                    "Encrypting data",
                    "Printing data"
                ],
                answer: 1
            },

            {
                question:
                    "Which Python library is commonly used for data analysis?",
                options: [
                    "Pandas",
                    "React",
                    "Laravel",
                    "Bootstrap"
                ],
                answer: 0
            },

            {
                question: "What is data visualisation?",
                options: [
                    "Deleting information",
                    "Representing data visually",
                    "Encrypting information",
                    "Writing HTML"
                ],
                answer: 1
            },

            {
                question:
                    "Which is a measure of central tendency?",
                options: [
                    "Mean",
                    "HTML",
                    "Pixel",
                    "API"
                ],
                answer: 0
            },

            {
                question: "What is a dataset?",
                options: [
                    "A collection of related data",
                    "A web browser",
                    "A programming language",
                    "A network cable"
                ],
                answer: 0
            }

        ]
    },


    {
        id: "sql-basics",
        module: "SQL & Databases",
        icon: "🗄️",
        title: "SQL Fundamentals",
        description:
            "Test your knowledge of SQL and relational databases.",
        questions: [

            {
                question: "Which SQL command retrieves data?",
                options: [
                    "GET",
                    "SELECT",
                    "FETCHDATA",
                    "OPEN"
                ],
                answer: 1
            },

            {
                question: "Which clause filters records?",
                options: [
                    "WHERE",
                    "FILTER",
                    "LIMITER",
                    "CHECK"
                ],
                answer: 0
            },

            {
                question: "What does INNER JOIN return?",
                options: [
                    "All rows from the first table",
                    "Matching rows from both tables",
                    "All rows from both tables",
                    "Only unmatched rows"
                ],
                answer: 1
            },

            {
                question:
                    "Which function calculates an average?",
                options: [
                    "SUM",
                    "COUNT",
                    "AVG",
                    "TOTAL"
                ],
                answer: 2
            },

            {
                question: "Which clause groups records?",
                options: [
                    "GROUP BY",
                    "ORDER",
                    "COLLECT",
                    "COMBINE"
                ],
                answer: 0
            }

        ]
    },


    {
        id: "web-basics",
        module: "Web Development",
        icon: "🌐",
        title: "Web Development Basics",
        description:
            "Test your knowledge of HTML, CSS and JavaScript.",
        questions: [

            {
                question: "What does HTML provide?",
                options: [
                    "Structure",
                    "Database storage",
                    "Server hosting",
                    "Encryption"
                ],
                answer: 0
            },

            {
                question: "What does CSS control?",
                options: [
                    "Database queries",
                    "Presentation and styling",
                    "Server hardware",
                    "Passwords"
                ],
                answer: 1
            },

            {
                question:
                    "Which language adds interactivity to a webpage?",
                options: [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "SQL"
                ],
                answer: 2
            },

            {
                question: "What is responsive design?",
                options: [
                    "Design that adapts to screen sizes",
                    "A database technique",
                    "A programming language",
                    "A security protocol"
                ],
                answer: 0
            },

            {
                question: "What does DOM stand for?",
                options: [
                    "Document Object Model",
                    "Digital Online Module",
                    "Data Object Machine",
                    "Document Online Manager"
                ],
                answer: 0
            }

        ]
    }

];


/* =========================================
   ASSIGNMENTS
========================================= */

const assignments = [

    {
        id: "ai-report",

        title: "AI Research Report",

        module: "Artificial Intelligence",

        dueDate: "2026-08-28",

        priority: "High",

        icon: "AI",

        description:
            "Research and critically evaluate a current application of Artificial Intelligence.",

        brief:
            "Write a research report exploring how Artificial Intelligence is being used in a real-world industry. You should explain the relevant AI technologies, discuss their benefits and limitations, and support your discussion using reliable academic and industry sources.",

        outcomes: [
            "Explain key Artificial Intelligence concepts.",
            "Research a real-world AI application.",
            "Critically evaluate the benefits and limitations of AI.",
            "Use reliable academic and industry sources.",
            "Present findings in a professional report."
        ],

        tasks: [
            "Choose an AI application or industry.",
            "Research relevant AI technologies.",
            "Find academic and industry sources.",
            "Create an introduction.",
            "Explain how the AI technology works.",
            "Discuss advantages and disadvantages.",
            "Include real-world examples.",
            "Write a conclusion.",
            "Add references.",
            "Proofread and submit the final report."
        ]
    },


    {
        id: "cyber-case",

        title: "Cybersecurity Case Study",

        module: "Cybersecurity",

        dueDate: "2026-09-02",

        priority: "High",

        icon: "CS",

        description:
            "Investigate a real-world cybersecurity incident and analyse how it happened and how it could have been prevented.",

        brief:
            "Select a real-world cybersecurity incident and produce a detailed case study explaining the attack, vulnerabilities involved, impact on the organisation and security measures that could have reduced the risk.",

        outcomes: [
            "Understand common cybersecurity threats.",
            "Analyse a real-world security incident.",
            "Identify vulnerabilities.",
            "Explain appropriate security controls.",
            "Evaluate security recommendations."
        ],

        tasks: [
            "Choose a cybersecurity incident.",
            "Research the organisation involved.",
            "Identify the type of attack.",
            "Explain how the attack occurred.",
            "Identify the vulnerabilities.",
            "Analyse the impact.",
            "Research how the attack could have been prevented.",
            "Recommend security controls.",
            "Write your conclusion.",
            "Add references and proofread."
        ]
    },


    {
        id: "sql-project",

        title: "SQL Database Project",

        module: "SQL & Databases",

        dueDate: "2026-09-05",

        priority: "Medium",

        icon: "SQL",

        description:
            "Design and develop a relational database using SQL.",

        brief:
            "Create a relational database for a fictional organisation. The project should demonstrate database design, relationships, SQL queries and data analysis.",

        outcomes: [
            "Understand relational database design.",
            "Create database tables.",
            "Use primary and foreign keys.",
            "Write SQL queries.",
            "Use JOIN operations.",
            "Analyse database information."
        ],

        tasks: [
            "Choose a database scenario.",
            "Identify database requirements.",
            "Create an ER diagram.",
            "Design the database tables.",
            "Create primary keys.",
            "Create foreign keys.",
            "Insert sample data.",
            "Write SELECT queries.",
            "Create WHERE queries.",
            "Create JOIN queries.",
            "Test the database.",
            "Document the database."
        ]
    },


    {
        id: "ux-report",

        title: "UX Research Report",

        module: "UX/UI Design",

        dueDate: "2026-09-08",

        priority: "Medium",

        icon: "UX",

        description:
            "Conduct user research and produce a UX research report.",

        brief:
            "Investigate the needs and behaviours of users for a proposed digital product. Use appropriate research methods and present your findings with recommendations for improving the user experience.",

        outcomes: [
            "Understand user research methods.",
            "Identify user needs.",
            "Create user personas.",
            "Analyse research findings.",
            "Produce UX recommendations."
        ],

        tasks: [
            "Define the research problem.",
            "Identify your target users.",
            "Create research questions.",
            "Choose appropriate research methods.",
            "Conduct user research.",
            "Analyse the findings.",
            "Create user personas.",
            "Identify key pain points.",
            "Create UX recommendations.",
            "Write the final report."
        ]
    },


    {
        id: "python-data",

        title: "Python Data Analysis",

        module: "Data Science",

        dueDate: "2026-09-12",

        priority: "Low",

        icon: "PY",

        description:
            "Use Python to analyse, clean and visualise a dataset.",

        brief:
            "Select a suitable dataset and use Python to clean, analyse and visualise the data. Your final submission should explain your methodology and findings.",

        outcomes: [
            "Use Python for data analysis.",
            "Clean a dataset.",
            "Use Pandas and NumPy.",
            "Create data visualisations.",
            "Interpret analytical results."
        ],

        tasks: [
            "Choose a dataset.",
            "Import the dataset into Python.",
            "Inspect the data.",
            "Identify missing values.",
            "Clean the dataset.",
            "Perform exploratory analysis.",
            "Calculate useful statistics.",
            "Create visualisations.",
            "Interpret your findings.",
            "Write the final analysis."
        ]
    },


    {
        id: "responsive-web",

        title: "Responsive Website",

        module: "Web Development",

        dueDate: "2026-09-15",

        priority: "Medium",

        icon: "WEB",

        description:
            "Design and develop a responsive website using HTML, CSS and JavaScript.",

        brief:
            "Create a professional responsive website that works across desktop, tablet and mobile devices. The project should demonstrate semantic HTML, modern CSS and JavaScript functionality.",

        outcomes: [
            "Create semantic HTML.",
            "Use responsive CSS.",
            "Implement JavaScript functionality.",
            "Apply accessibility principles.",
            "Optimise the website for different devices."
        ],

        tasks: [
            "Define the website requirements.",
            "Create wireframes.",
            "Design the website.",
            "Create the HTML structure.",
            "Create responsive CSS.",
            "Add JavaScript functionality.",
            "Add accessibility features.",
            "Test on desktop.",
            "Test on tablet.",
            "Test on mobile.",
            "Test links and functionality.",
            "Complete the final submission."
        ]
    }

];


/* =========================================
   ASSIGNMENT STATE
========================================= */

let assignmentState =
    JSON.parse(
        localStorage.getItem(
            "studyAIAssignments"
        )
    ) || {};


function getAssignmentState(id) {

    if (!assignmentState[id]) {

        assignmentState[id] = {

            progress: 0,

            completedTasks: [],

            notes: "",

            fileName: "",

            submitted: false

        };

    }

    return assignmentState[id];

}


function saveAssignmentState() {

    localStorage.setItem(
        "studyAIAssignments",
        JSON.stringify(
            assignmentState
        )
    );

}


/* =========================================
   NAVIGATION
========================================= */

document.querySelectorAll(
    ".nav-item"
).forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const page =
                button.dataset.page;

            showPage(page);

            document
                .querySelectorAll(
                    ".nav-item"
                )
                .forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });

            button.classList.add(
                "active"
            );

        }
    );

});


function showPage(pageId) {

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove(
                "active"
            );

        });


    const page =
        document.getElementById(
            pageId
        );


    if (page) {

        page.classList.add(
            "active"
        );

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   USER NAME
========================================= */

function updateUserUI() {

    const welcome =
        document.getElementById(
            "welcomeName"
        );

    const header =
        document.getElementById(
            "headerName"
        );

    const avatar =
        document.getElementById(
            "avatar"
        );

    const input =
        document.getElementById(
            "nameInput"
        );


    if (welcome) {

        welcome.textContent =
            userName;

    }


    if (header) {

        header.textContent =
            userName;

    }


    if (avatar) {

        avatar.textContent =
            userName
                .charAt(0)
                .toUpperCase();

    }


    if (input) {

        input.value =
            userName;

    }

}


function saveUserName() {

    const input =
        document.getElementById(
            "nameInput"
        );


    if (!input) return;


    const name =
        input.value.trim();


    if (!name) {

        return;

    }


    userName =
        name;


    localStorage.setItem(
        "studyAIUserName",
        userName
    );


    updateUserUI();


    const message =
        document.getElementById(
            "settingsMessage"
        );


    if (message) {

        message.textContent =
            "Your name has been updated.";

    }

}


updateUserUI();


/* =========================================
   MODULES
========================================= */

function getModuleProgress(module) {

    const results =
        appData.quizResults.filter(
            result =>
                result.module === module.name
        );


    if (!results.length) {

        return 0;

    }


    return Math.max(
        ...results.map(
            result =>
                result.percentage
        )
    );

}


function renderModules() {

    const container =
        document.getElementById(
            "modulesGrid"
        );


    if (!container) return;


    container.innerHTML = "";


    modules.forEach(module => {

        const progress =
            getModuleProgress(
                module
            );


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "module-card";


        card.innerHTML = `

            <div class="module-top">

                <div class="module-symbol">
                    ${module.icon}
                </div>

            </div>

            <h2>
                ${module.name}
            </h2>

            <p>
                ${module.description}
            </p>

            <div class="module-progress">

                <div
                    style="width:${progress}%"
                ></div>

            </div>

            <div class="module-meta">

                <span>
                    ${progress}% Complete
                </span>

                <span>
                    ${module.topics.length} Topics
                </span>

            </div>

            <button
                class="module-button"
                onclick="
                    openModule('${module.id}')
                "
            >
                Explore Module →
            </button>

        `;


        container.appendChild(
            card
        );

    });

}


function openModule(moduleId) {

    const module =
        modules.find(
            item =>
                item.id === moduleId
        );


    if (!module) {

        return;

    }


    const progress =
        getModuleProgress(
            module
        );


    const container =
        document.getElementById(
            "moduleDetailContent"
        );


    if (!container) return;


    container.innerHTML = `

        <div class="detail-header">

            <div class="module-symbol">
                ${module.icon}
            </div>

            <h1>
                ${module.name}
            </h1>

            <p>
                ${module.description}
            </p>

            <br>

            <strong>
                ${progress}% complete
            </strong>

        </div>


        <h2 class="section-title">
            Topics
        </h2>


        <div class="topic-grid">

            ${module.topics
                .map(
                    (topic, index) => `

                        <div class="topic-card">

                            <div class="topic-status">

                                ${
                                    index < 2
                                        ? "✓"
                                        : "○"
                                }

                            </div>

                            <div>

                                <h3>
                                    ${topic}
                                </h3>

                                <p>

                                    ${
                                        index < 2
                                            ? "Completed"
                                            : "Ready to study"
                                    }

                                </p>

                            </div>

                        </div>

                    `
                )
                .join("")
            }

        </div>


        <div class="detail-actions">

            <button
                class="primary-button"
                onclick="
                    showPage('quizzes')
                "
            >
                ✓ Take Quiz
            </button>


            <button
                class="secondary-button"
                onclick="
                    showPage('flashcards')
                "
            >
                ◇ Study Flashcards
            </button>


            <button
                class="secondary-button"
                onclick="
                    showPage('notes')
                "
            >
                ▤ View Notes
            </button>

        </div>

    `;


    showPage(
        "moduleDetail"
    );

}


/* =========================================
   QUIZZES
========================================= */

function renderQuizzes() {

    const container =
        document.getElementById(
            "quizList"
        );


    if (!container) return;


    container.innerHTML = "";


    quizzes.forEach(quiz => {

        const previous =
            appData.quizResults.find(
                result =>
                    result.quizId === quiz.id
            );


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "quiz-card";


        card.innerHTML = `

            <div class="quiz-symbol">
                ${quiz.icon}
            </div>

            <h2>
                ${quiz.title}
            </h2>

            <p>
                ${quiz.description}
            </p>

            <div class="quiz-info">

                <span>
                    ${quiz.questions.length}
                    Questions
                </span>

                <span>

                    ${
                        previous
                            ? previous.percentage + "%"
                            : "Not attempted"
                    }

                </span>

            </div>

            <button
                class="quiz-start"
                onclick="
                    startQuiz('${quiz.id}')
                "
            >

                ${
                    previous
                        ? "Try Again →"
                        : "Start Quiz →"
                }

            </button>

        `;


        container.appendChild(
            card
        );

    });

}


let currentQuiz = null;

let currentQuestion = 0;

let currentScore = 0;


function startQuiz(quizId) {

    currentQuiz =
        quizzes.find(
            quiz =>
                quiz.id === quizId
        );


    if (!currentQuiz) {

        return;

    }


    currentQuestion = 0;

    currentScore = 0;


    showPage(
        "quizPlayer"
    );


    renderQuestion();

}


function renderQuestion() {

    const container =
        document.getElementById(
            "quizPlayerContent"
        );


    if (!container ||
        !currentQuiz
    ) {

        return;

    }


    const question =
        currentQuiz.questions[
            currentQuestion
        ];


    const percentage =
        (
            currentQuestion /
            currentQuiz.questions.length
        ) * 100;


    container.innerHTML = `

        <span class="question-number">

            QUESTION
            ${currentQuestion + 1}
            OF
            ${currentQuiz.questions.length}

        </span>


        <div class="quiz-progress">

            <div
                style="
                    width:${percentage}%
                "
            ></div>

        </div>


        <h2 class="quiz-question">

            ${question.question}

        </h2>


        <div class="answer-list">

            ${question.options
                .map(
                    (option, index) => `

                        <button
                            class="answer-option"
                            onclick="
                                answerQuestion(
                                    ${index}
                                )
                            "
                        >
                            ${option}
                        </button>

                    `
                )
                .join("")
            }

        </div>


        <div
            id="quizFeedback"
        ></div>

    `;

}


function answerQuestion(
    selected
) {

    const question =
        currentQuiz.questions[
            currentQuestion
        ];


    const buttons =
        document.querySelectorAll(
            ".answer-option"
        );


    buttons.forEach(
        button => {

            button.disabled =
                true;

        }
    );


    if (
        selected ===
        question.answer
    ) {

        buttons[selected]
            .classList.add(
                "correct"
            );

        currentScore++;

    } else {

        buttons[selected]
            .classList.add(
                "incorrect"
            );

        buttons[
            question.answer
        ].classList.add(
            "correct"
        );

    }


    const feedback =
        document.getElementById(
            "quizFeedback"
        );


    if (!feedback) return;


    feedback.innerHTML = `

        <button
            class="primary-button quiz-next"
            onclick="
                nextQuestion()
            "
        >

            ${
                currentQuestion ===
                currentQuiz.questions.length - 1

                    ? "Finish Quiz"

                    : "Next Question →"
            }

        </button>

    `;

}


function nextQuestion() {

    currentQuestion++;


    if (
        currentQuestion >=
        currentQuiz.questions.length
    ) {

        finishQuiz();

        return;

    }


    renderQuestion();

}


function finishQuiz() {

    const total =
        currentQuiz.questions.length;


    const percentage =
        Math.round(
            (
                currentScore /
                total
            ) * 100
        );


    const result = {

        quizId:
            currentQuiz.id,

        module:
            currentQuiz.module,

        percentage,

        score:
            currentScore,

        total,

        date:
            new Date().toISOString()

    };


    const existing =
        appData.quizResults.findIndex(
            item =>
                item.quizId ===
                currentQuiz.id
        );


    if (
        existing >= 0
    ) {

        appData.quizResults[
            existing
        ] = result;

    } else {

        appData.quizResults.push(
            result
        );

    }


    saveData();


    const recommendation =
        getRecommendation(
            percentage,
            currentQuiz.module
        );


    const container =
        document.getElementById(
            "quizPlayerContent"
        );


    if (!container) return;


    container.innerHTML = `

        <div class="quiz-result">

            <span class="eyebrow">
                QUIZ COMPLETE
            </span>


            <h1>
                ${percentage}%
            </h1>


            <p>

                You scored

                <strong>
                    ${currentScore}
                </strong>

                out of

                <strong>
                    ${total}
                </strong>.

            </p>


            <div class="recommendation">

                <span class="card-label">
                    ✦ STUDY AI RECOMMENDATION
                </span>

                <h2>
                    ${recommendation.title}
                </h2>

                <p>
                    ${recommendation.text}
                </p>

            </div>


            <br>


            <button
                class="primary-button"
                onclick="
                    showPage('quizzes')
                "
            >
                Back to Quizzes
            </button>

        </div>

    `;


    updateDashboard();

    renderProgress();

}


function getRecommendation(
    score,
    module
) {

    if (score >= 80) {

        return {

            title:
                "Excellent work! 🎉",

            text:
                `You have a strong understanding of ${module}. Try an advanced quiz or move on to a new topic.`

        };

    }


    if (score >= 60) {

        return {

            title:
                "You're making good progress.",

            text:
                `Review your weaker areas in ${module} and try the quiz again to improve your score.`

        };

    }


    return {

        title:
            "Let's strengthen your knowledge.",

        text:
            `We recommend reviewing your ${module} notes and flashcards before attempting the quiz again.`

    };

}


/* =========================================
   NOTES
========================================= */

function saveNote() {

    const title =
        document.getElementById(
            "noteTitle"
        );


    const module =
        document.getElementById(
            "noteModule"
        );


    const content =
        document.getElementById(
            "noteContent"
        );


    if (!title ||
        !module ||
        !content
    ) {

        return;

    }


    const titleValue =
        title.value.trim();


    const contentValue =
        content.value.trim();


    if (
        !titleValue ||
        !contentValue
    ) {

        alert(
            "Please enter a title and note content."
        );

        return;

    }


    appData.notes.push({

        id:
            Date.now(),

        title:
            titleValue,

        module:
            module.value,

        content:
            contentValue,

        date:
            new Date()
                .toLocaleDateString()

    });


    saveData();


    title.value = "";

    content.value = "";


    renderNotes();

}


function renderNotes() {

    const container =
        document.getElementById(
            "notesList"
        );


    if (!container) return;


    if (
        appData.notes.length === 0
    ) {

        container.innerHTML = `

            <div class="note-card">

                <h3>
                    No notes yet
                </h3>

                <p>
                    Create your first study note.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML =
        appData.notes
            .slice()
            .reverse()
            .map(
                note => `

                    <article
                        class="note-card"
                    >

                        <h3>
                            ${escapeHTML(
                                note.title
                            )}
                        </h3>

                        <span
                            class="note-module"
                        >

                            ${escapeHTML(
                                note.module
                            )}

                            ·

                            ${note.date}

                        </span>


                        <p>
                            ${escapeHTML(
                                note.content
                            )}
                        </p>

                    </article>

                `
            )
            .join("");

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(
    text
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text || "";


    return div.innerHTML;

}


/* =========================================
   FLASHCARDS
========================================= */

const flashcards = [

    {
        question:
            "What is Artificial Intelligence?",

        answer:
            "The simulation of human intelligence by machines."
    },

    {
        question:
            "What is machine learning?",

        answer:
            "A method where computer systems learn patterns from data."
    },

    {
        question:
            "What does SQL stand for?",

        answer:
            "Structured Query Language."
    },

    {
        question:
            "What does INNER JOIN do?",

        answer:
            "It returns rows where there is a matching value in both tables."
    },

    {
        question:
            "What is encryption?",

        answer:
            "The process of transforming information so it can only be accessed by authorised parties."
    },

    {
        question:
            "What is HTML?",

        answer:
            "HyperText Markup Language, used to structure web content."
    },

    {
        question:
            "What is a Python list?",

        answer:
            "An ordered, mutable collection of values."
    },

    {
        question:
            "What is UX?",

        answer:
            "User Experience — the overall experience a person has when interacting with a product."
    }

];


let flashIndex = 0;


function renderFlashcard() {

    const card =
        flashcards[
            flashIndex
        ];


    const question =
        document.getElementById(
            "flashQuestion"
        );


    const answer =
        document.getElementById(
            "flashAnswer"
        );


    const count =
        document.getElementById(
            "flashcardCount"
        );


    const flashcard =
        document.getElementById(
            "flashcard"
        );


    if (question) {

        question.textContent =
            card.question;

    }


    if (answer) {

        answer.textContent =
            card.answer;

    }


    if (count) {

        count.textContent =
            `${flashIndex + 1} / ${flashcards.length}`;

    }


    if (flashcard) {

        flashcard.classList.remove(
            "flipped"
        );

    }

}


function flipCard() {

    const card =
        document.getElementById(
            "flashcard"
        );


    if (card) {

        card.classList.toggle(
            "flipped"
        );

    }

}


function nextFlashcard() {

    flashIndex++;


    if (
        flashIndex >=
        flashcards.length
    ) {

        flashIndex = 0;

    }


    renderFlashcard();

}


function previousFlashcard() {

    flashIndex--;


    if (
        flashIndex < 0
    ) {

        flashIndex =
            flashcards.length - 1;

    }


    renderFlashcard();

}


/* =========================================
   ASSIGNMENTS
========================================= */

function renderAssignments() {

    const container =
        document.getElementById(
            "assignmentGrid"
        );


    if (!container) return;


    container.innerHTML = "";


    assignments.forEach(
        assignment => {

            const state =
                getAssignmentState(
                    assignment.id
                );


            const status =
                getAssignmentStatus(
                    assignment,
                    state
                );


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "assignment-full-card";


            card.onclick =
                () => {

                    openAssignment(
                        assignment.id
                    );

                };


            card.innerHTML = `

                <div
                    class="assignment-full-icon"
                >
                    ${assignment.icon}
                </div>


                <div
                    class="assignment-full-info"
                >

                    <h3>
                        ${assignment.title}
                    </h3>


                    <p>
                        ${assignment.module}
                    </p>


                    <div
                        class="assignment-card-progress"
                    >

                        <div
                            class="assignment-progress-bar"
                        >

                            <div
                                style="
                                    width:${state.progress}%
                                "
                            ></div>

                        </div>


                        <span>
                            ${state.progress}%
                            complete
                        </span>

                    </div>


                    <small>

                        Due:

                        ${formatAssignmentDate(
                            assignment.dueDate
                        )}

                    </small>

                </div>


                <div
                    class="assignment-card-side"
                >

                    <span
                        class="
                            priority-label
                            priority-${assignment.priority.toLowerCase()}
                        "
                    >
                        ${assignment.priority}
                    </span>


                    <span
                        class="
                            assignment-status-label
                            ${status.className}
                        "
                    >
                        ${status.label}
                    </span>


                    <span
                        class="assignment-arrow"
                    >
                        →
                    </span>

                </div>

            `;


            container.appendChild(
                card
            );

        }
    );


    renderDashboardAssignments();

}


/* =========================================
   OPEN ASSIGNMENT
========================================= */

function openAssignment(
    id
) {

    const assignment =
        assignments.find(
            item =>
                item.id === id
        );


    if (!assignment) return;


    const state =
        getAssignmentState(
            id
        );


    const list =
        document.getElementById(
            "assignmentListView"
        );


    const details =
        document.getElementById(
            "assignmentDetailsView"
        );


    if (list) {

        list.style.display =
            "none";

    }


    if (details) {

        details.style.display =
            "block";

    }


    renderAssignmentDetails(
        assignment,
        state
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   RENDER ASSIGNMENT DETAILS
========================================= */

function renderAssignmentDetails(
    assignment,
    state
) {

    const container =
        document.getElementById(
            "assignmentDetails"
        );


    if (!container) return;


    container.innerHTML = `

        <div
            class="assignment-detail-card"
        >

            <button
                class="back-assignment-btn"
                onclick="
                    showAssignmentList()
                "
            >
                ← Back to assignments
            </button>


            <div
                class="detail-top"
            >

                <div>

                    <span
                        class="eyebrow"
                    >
                        ${assignment.module}
                    </span>


                    <h2>
                        ${assignment.title}
                    </h2>


                    <p
                        class="detail-module"
                    >
                        ${assignment.description}
                    </p>

                </div>


                <div
                    class="detail-due-box"
                >

                    <span>
                        DUE DATE
                    </span>


                    <strong>
                        ${formatAssignmentDate(
                            assignment.dueDate
                        )}
                    </strong>


                    <small>
                        ${getDaysRemaining(
                            assignment.dueDate
                        )}
                    </small>

                </div>

            </div>


            <!-- BRIEF -->

            <div
                class="detail-section"
            >

                <h3>
                    📋 Assignment Brief
                </h3>


                <p>
                    ${assignment.brief}
                </p>

            </div>


            <!-- OUTCOMES -->

            <div
                class="detail-section"
            >

                <h3>
                    🎯 Learning Outcomes
                </h3>


                <ul>

                    ${assignment.outcomes
                        .map(
                            outcome => `
                                <li>
                                    ${outcome}
                                </li>
                            `
                        )
                        .join("")
                    }

                </ul>

            </div>


            <!-- TASKS -->

            <div
                class="detail-section"
            >

                <h3>
                    ✓ What You Need To Complete
                </h3>


                <div
                    class="assignment-task-list"
                >

                    ${assignment.tasks
                        .map(
                            (
                                task,
                                index
                            ) => {

                                const checked =
                                    state.completedTasks
                                        .includes(
                                            index
                                        );


                                return `

                                    <div
                                        class="
                                            assignment-task
                                            ${
                                                checked
                                                    ? "completed"
                                                    : ""
                                            }
                                        "
                                    >

                                        <input
                                            type="checkbox"

                                            id="
                                                assignment-task-${assignment.id}-${index}
                                            "

                                            ${
                                                checked
                                                    ? "checked"
                                                    : ""
                                            }

                                            onchange="
                                                toggleAssignmentTask(
                                                    '${assignment.id}',
                                                    ${index}
                                                )
                                            "
                                        >


                                        <label
                                            for="
                                                assignment-task-${assignment.id}-${index}
                                            "
                                        >
                                            ${task}
                                        </label>

                                    </div>

                                `;

                            }
                        )
                        .join("")
                    }

                </div>

            </div>


            <!-- PROGRESS -->

            <div
                class="detail-section"
            >

                <h3>
                    📊 Your Progress
                </h3>


                <div
                    class="assignment-detail-progress"
                >

                    <div
                        class="progress-header"
                    >

                        <span>
                            Assignment completion
                        </span>


                        <strong>
                            ${state.progress}%
                        </strong>

                    </div>


                    <div
                        class="progress-bar"
                    >

                        <div
                            class="progress-fill"
                            style="
                                width:${state.progress}%
                            "
                        ></div>

                    </div>

                </div>

            </div>


            <!-- NOTES -->

            <div
                class="detail-section"
            >

                <h3>
                    📝 Assignment Notes
                </h3>


                <textarea
                    id="assignmentNotes"
                    class="assignment-notes"
                    placeholder="
                        Add your notes, ideas,
                        research or reminders...
                    "
                    oninput="
                        saveAssignmentNotes(
                            '${assignment.id}'
                        )
                    "
                >${escapeHTML(
                    state.notes
                )}</textarea>

            </div>


            <!-- SUBMISSION -->

            <div
                class="submission-box"
            >

                <h3>
                    📤 Submit Your Work
                </h3>


                <p>

                    Complete all the required
                    tasks and upload your finished
                    assignment before the due date.

                </p>


                <label
                    class="file-upload"
                >

                    <input
                        type="file"
                        id="assignmentFile"
                        accept="
                            .pdf,
                            .doc,
                            .docx,
                            .ppt,
                            .pptx,
                            .zip
                        "
                        onchange="
                            handleAssignmentFile(
                                '${assignment.id}'
                            )
                        "
                    >


                    <strong>
                        📁 Choose Assignment File
                    </strong>


                    <span>
                        Click to select your completed work
                    </span>

                </label>


                <div
                    id="selectedFile"
                    class="selected-file"
                >

                    ${
                        state.fileName
                            ? `📎 ${escapeHTML(
                                state.fileName
                            )}`
                            : "No file selected"
                    }

                </div>


                <button
                    class="submit-assignment-btn"

                    onclick="
                        submitAssignment(
                            '${assignment.id}'
                        )
                    "

                    ${
                        state.submitted
                            ? "disabled"
                            : ""
                    }
                >

                    ${
                        state.submitted
                            ? "✓ Assignment Submitted"
                            : "Submit Assignment"
                    }

                </button>


                ${
                    state.submitted
                        ? `

                            <div
                                class="
                                    submission-success
                                "
                            >

                                ✓ Assignment submitted successfully.

                                <br>

                                <small>
                                    ${escapeHTML(
                                        state.fileName
                                    )}
                                </small>

                            </div>

                        `
                        : ""
                }

            </div>

        </div>

    `;

}


/* =========================================
   TOGGLE ASSIGNMENT TASK
========================================= */

function toggleAssignmentTask(
    assignmentId,
    taskIndex
) {

    const assignment =
        assignments.find(
            item =>
                item.id === assignmentId
        );


    if (!assignment) return;


    const state =
        getAssignmentState(
            assignmentId
        );


    const existing =
        state.completedTasks.indexOf(
            taskIndex
        );


    if (
        existing === -1
    ) {

        state.completedTasks.push(
            taskIndex
        );

    } else {

        state.completedTasks.splice(
            existing,
            1
        );

    }


    state.progress =
        Math.round(

            (
                state.completedTasks.length /
                assignment.tasks.length
            ) * 100

        );


    saveAssignmentState();


    renderAssignmentDetails(
        assignment,
        state
    );


    renderAssignments();

}


/* =========================================
   SAVE ASSIGNMENT NOTES
========================================= */

function saveAssignmentNotes(
    assignmentId
) {

    const textarea =
        document.getElementById(
            "assignmentNotes"
        );


    if (!textarea) return;


    const state =
        getAssignmentState(
            assignmentId
        );


    state.notes =
        textarea.value;


    saveAssignmentState();

}


/* =========================================
   HANDLE FILE
========================================= */

function handleAssignmentFile(
    assignmentId
) {

    const input =
        document.getElementById(
            "assignmentFile"
        );


    if (
        !input ||
        !input.files.length
    ) {

        return;

    }


    const file =
        input.files[0];


    const state =
        getAssignmentState(
            assignmentId
        );


    state.fileName =
        file.name;


    saveAssignmentState();


    const selected =
        document.getElementById(
            "selectedFile"
        );


    if (selected) {

        selected.innerHTML =
            `📎 ${escapeHTML(
                file.name
            )}`;

    }

}


/* =========================================
   SUBMIT ASSIGNMENT
========================================= */

function submitAssignment(
    assignmentId
) {

    const state =
        getAssignmentState(
            assignmentId
        );


    const input =
        document.getElementById(
            "assignmentFile"
        );


    if (
        !state.fileName &&
        (
            !input ||
            !input.files.length
        )
    ) {

        alert(
            "Please choose your completed assignment before submitting."
        );

        return;

    }


    const assignment =
        assignments.find(
            item =>
                item.id === assignmentId
        );


    if (!assignment) return;


    const confirmation =
        confirm(
            `Are you sure you want to submit "${assignment.title}"?`
        );


    if (!confirmation) {

        return;

    }


    state.submitted =
        true;


    state.progress =
        100;


    state.completedTasks =
        assignment.tasks.map(
            (_, index) =>
                index
        );


    saveAssignmentState();


    renderAssignmentDetails(
        assignment,
        state
    );


    renderAssignments();


    updateAssignmentStats();


    alert(
        "✓ Assignment submitted successfully!"
    );

}


/* =========================================
   ASSIGNMENT STATUS
========================================= */

function getAssignmentStatus(
    assignment,
    state
) {

    if (
        state.submitted
    ) {

        return {

            label:
                "Submitted",

            className:
                "status-submitted"

        };

    }


    const today =
        new Date();


    const due =
        new Date(
            assignment.dueDate
        );


    if (
        due < today &&
        state.progress < 100
    ) {

        return {

            label:
                "Overdue",

            className:
                "status-overdue"

        };

    }


    if (
        state.progress > 0
    ) {

        return {

            label:
                "In Progress",

            className:
                "status-progress"

        };

    }


    return {

        label:
            "Not Started",

        className:
            "status-not-started"

    };

}


/* =========================================
   DATE FORMAT
========================================= */

function formatAssignmentDate(
    date
) {

    return new Date(
        date
    ).toLocaleDateString(
        "en-GB",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


/* =========================================
   DAYS REMAINING
========================================= */

function getDaysRemaining(
    date
) {

    const today =
        new Date();


    const due =
        new Date(date);


    today.setHours(
        0,
        0,
        0,
        0
    );


    due.setHours(
        0,
        0,
        0,
        0
    );


    const difference =
        due - today;


    const days =
        Math.ceil(
            difference /
            (
                1000 *
                60 *
                60 *
                24
            )
        );


    if (
        days < 0
    ) {

        return `
            ⚠
            ${Math.abs(days)}
            day${Math.abs(days) === 1 ? "" : "s"}
            overdue
        `;

    }


    if (
        days === 0
    ) {

        return "⚠ Due today";

    }


    if (
        days === 1
    ) {

        return "⏳ Due tomorrow";

    }


    return `
        ⏳ ${days} days remaining
    `;

}


/* =========================================
   ASSIGNMENT STATISTICS
========================================= */

function updateAssignmentStats() {

    const total =
        assignments.length;


    let pending = 0;

    let completed = 0;

    let overdue = 0;


    assignments.forEach(
        assignment => {

            const state =
                getAssignmentState(
                    assignment.id
                );


            const status =
                getAssignmentStatus(
                    assignment,
                    state
                );


            if (
                status.label ===
                "Submitted"
            ) {

                completed++;

            } else if (
                status.label ===
                "Overdue"
            ) {

                overdue++;

            } else {

                pending++;

            }

        }
    );


    const totalElement =
        document.getElementById(
            "totalAssignments"
        );


    const pendingElement =
        document.getElementById(
            "pendingAssignments"
        );


    const completedElement =
        document.getElementById(
            "completedAssignments"
        );


    const overdueElement =
        document.getElementById(
            "overdueAssignments"
        );


    if (totalElement) {

        totalElement.textContent =
            total;

    }


    if (pendingElement) {

        pendingElement.textContent =
            pending;

    }


    if (completedElement) {

        completedElement.textContent =
            completed;

    }


    if (overdueElement) {

        overdueElement.textContent =
            overdue;

    }

}


/* =========================================
   BACK TO ASSIGNMENT LIST
========================================= */

function showAssignmentList() {

    const details =
        document.getElementById(
            "assignmentDetailsView"
        );


    const list =
        document.getElementById(
            "assignmentListView"
        );


    if (details) {

        details.style.display =
            "none";

    }


    if (list) {

        list.style.display =
            "block";

    }


    renderAssignments();


    updateAssignmentStats();


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   DASHBOARD ASSIGNMENTS
========================================= */

function renderDashboardAssignments() {

    const dashboard =
        document.getElementById(
            "dashboardAssignments"
        );


    if (!dashboard) return;


    dashboard.innerHTML =
        assignments
            .slice(0, 3)
            .map(
                assignment => {

                    const state =
                        getAssignmentState(
                            assignment.id
                        );


                    return `

                        <div
                            class="mini-assignment"

                            onclick="
                                openAssignment(
                                    '${assignment.id}'
                                )
                            "

                            style="
                                cursor:pointer;
                            "
                        >

                            <span
                                class="
                                    assignment-dot
                                "
                            ></span>


                            <div>

                                <strong>
                                    ${assignment.title}
                                </strong>


                                <span>

                                    Due

                                    ${formatAssignmentDate(
                                        assignment.dueDate
                                    )}

                                </span>

                            </div>


                            <small>
                                ${state.progress}%
                            </small>

                        </div>

                    `;

                }
            )
            .join("");

}


/* =========================================
   PROGRESS
========================================= */

function renderProgress() {

    const results =
        appData.quizResults;


    let average = 0;


    if (
        results.length > 0
    ) {

        average =
            Math.round(

                results.reduce(
                    (
                        total,
                        result
                    ) =>
                        total +
                        result.percentage,

                    0
                ) /

                results.length

            );

    }


    const overall =
        document.getElementById(
            "overallProgress"
        );


    const progressBar =
        document.getElementById(
            "overallProgressBar"
        );


    const completed =
        document.getElementById(
            "completedQuizCount"
        );


    const questions =
        document.getElementById(
            "questionsAnswered"
        );


    if (overall) {

        overall.textContent =
            average + "%";

    }


    if (progressBar) {

        progressBar.style.width =
            average + "%";

    }


    if (completed) {

        completed.textContent =
            results.length;

    }


    if (questions) {

        questions.textContent =
            results.reduce(
                (
                    total,
                    result
                ) =>
                    total +
                    result.total,

                0
            );

    }


    const container =
        document.getElementById(
            "moduleProgressList"
        );


    if (!container) return;


    container.innerHTML =
        modules
            .map(
                module => {

                    const progress =
                        getModuleProgress(
                            module
                        );


                    return `

                        <div
                            class="
                                module-progress-row
                            "
                        >

                            <div
                                class="
                                    module-progress-row-top
                                "
                            >

                                <strong>

                                    ${module.icon}

                                    ${module.name}

                                </strong>


                                <span>
                                    ${progress}%
                                </span>

                            </div>


                            <div
                                class="progress-line"
                            >

                                <div
                                    style="
                                        width:${progress}%
                                    "
                                ></div>

                            </div>

                        </div>

                    `;

                }
            )
            .join("");

}


/* =========================================
   DASHBOARD
========================================= */

function updateDashboard() {

    const results =
        appData.quizResults;


    let average = 0;


    if (
        results.length > 0
    ) {

        average =
            Math.round(

                results.reduce(
                    (
                        sum,
                        result
                    ) =>
                        sum +
                        result.percentage,

                    0
                ) /

                results.length

            );

    }


    const quizAverage =
        document.getElementById(
            "quizAverage"
        );


    const flashcardStat =
        document.getElementById(
            "flashcardStat"
        );


    const streakStat =
        document.getElementById(
            "streakStat"
        );


    const studyTimeStat =
        document.getElementById(
            "studyTimeStat"
        );


    if (quizAverage) {

        quizAverage.textContent =
            average + "%";

    }


    if (flashcardStat) {

        flashcardStat.textContent =
            flashcards.length;

    }


    if (streakStat) {

        streakStat.textContent =
            `${appData.streak} Day${
                appData.streak === 1
                    ? ""
                    : "s"
            }`;

    }


    const hours =
        Math.floor(
            appData.studyMinutes /
            60
        );


    const minutes =
        appData.studyMinutes %
        60;


    if (studyTimeStat) {

        studyTimeStat.textContent =
            `${hours}h ${minutes}m`;

    }


    if (
        results.length > 0
    ) {

        const latest =
            results[
                results.length - 1
            ];


        const recommendation =
            getRecommendation(
                latest.percentage,
                latest.module
            );


        const recommendationText =
            document.getElementById(
                "recommendationText"
            );


        if (recommendationText) {

            recommendationText.textContent =
                recommendation.text;

        }

    }


    renderDashboardAssignments();

}


/* =========================================
   AI ASSISTANT
========================================= */

function getAIResponse(
    question
) {

    const q =
        question
            .toLowerCase();


    if (
        q.includes("sql") ||
        q.includes("database") ||
        q.includes("join")
    ) {

        return `
            SQL is a language used to communicate with
            relational databases. Start by learning SELECT,
            WHERE, GROUP BY and JOIN statements.
        `;

    }


    if (
        q.includes("cyber") ||
        q.includes("security") ||
        q.includes("encryption")
    ) {

        return `
            Cybersecurity focuses on protecting systems,
            networks and information from unauthorised access,
            attacks and damage. A good starting point is
            authentication, encryption and network security.
        `;

    }


    if (
        q.includes("ai") ||
        q.includes(
            "artificial intelligence"
        ) ||
        q.includes(
            "machine learning"
        )
    ) {

        return `
            Artificial Intelligence is the broader field of
            creating systems capable of performing tasks that
            normally require human intelligence. Machine
            learning is one approach where systems learn
            patterns from data.
        `;

    }


    if (
        q.includes("python") ||
        q.includes("data")
    ) {

        return `
            Python is widely used in data science because of
            libraries such as Pandas, NumPy and Matplotlib.
            A useful learning path is Python fundamentals,
            data cleaning, analysis and visualisation.
        `;

    }


    if (
        q.includes("html") ||
        q.includes("css") ||
        q.includes("javascript") ||
        q.includes("web")
    ) {

        return `
            Web development combines HTML for structure,
            CSS for presentation and JavaScript for
            interactivity. Start with semantic HTML,
            responsive CSS and JavaScript fundamentals.
        `;

    }


    return `
        That's a great study question. Try breaking the
        topic into smaller concepts, review your notes,
        create flashcards and then test yourself with a quiz.
    `;

}


function askAI(
    inputId
) {

    const input =
        document.getElementById(
            inputId
        );


    const answer =
        document.getElementById(
            "dashboardAnswer"
        );


    if (!input ||
        !answer
    ) {

        return;

    }


    const question =
        input.value.trim();


    if (!question) {

        answer.textContent =
            "Enter a question to get started.";

        return;

    }


    answer.innerHTML = `

        <strong>
            Study AI:
        </strong>

        ${getAIResponse(
            question
        )}

    `;


    input.value = "";

}


function handleAIEnter(
    event
) {

    if (
        event.key === "Enter"
    ) {

        sendAIMessage();

    }

}


function sendAIMessage() {

    const input =
        document.getElementById(
            "aiPageInput"
        );


    const question =
        input
            ? input.value.trim()
            : "";


    if (!question) {

        return;

    }


    const chat =
        document.getElementById(
            "aiChat"
        );


    if (!chat) return;


    chat.innerHTML += `

        <div
            class="
                chat-message
                user-message
            "
        >

            <div
                class="chat-avatar"
            >
                ${userName
                    .charAt(0)
                    .toUpperCase()}
            </div>


            <div>

                <strong>
                    ${escapeHTML(
                        userName
                    )}
                </strong>


                <p>
                    ${escapeHTML(
                        question
                    )}
                </p>

            </div>

        </div>

    `;


    setTimeout(
        () => {

            chat.innerHTML += `

                <div
                    class="
                        chat-message
                        ai-message
                    "
                >

                    <div
                        class="chat-avatar"
                    >
                        ✦
                    </div>


                    <div>

                        <strong>
                            Study AI
                        </strong>


                        <p>
                            ${getAIResponse(
                                question
                            )}
                        </p>

                    </div>

                </div>

            `;


            chat.scrollTop =
                chat.scrollHeight;

        },

        400

    );


    input.value = "";

}


/* =========================================
   FOCUS TIMER
========================================= */

let timerSeconds =
    25 * 60;


let timerInterval =
    null;


function updateTimerDisplay() {

    const minutes =
        Math.floor(
            timerSeconds /
            60
        );


    const seconds =
        timerSeconds %
        60;


    const display =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


    const timer =
        document.getElementById(
            "largeTimer"
        );


    if (timer) {

        timer.textContent =
            display;

    }

}


function startTimer() {

    if (
        timerInterval
    ) {

        return;

    }


    const status =
        document.getElementById(
            "timerStatus"
        );


    if (status) {

        status.textContent =
            "Focus session in progress...";

    }


    timerInterval =
        setInterval(
            () => {

                if (
                    timerSeconds <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );


                    timerInterval =
                        null;


                    appData.studyMinutes +=
                        25;


                    saveData();


                    updateDashboard();


                    if (status) {

                        status.textContent =
                            "Session complete! Great work 🎉";

                    }


                    timerSeconds =
                        25 * 60;


                    updateTimerDisplay();


                    return;

                }


                timerSeconds--;


                updateTimerDisplay();

            },

            1000
        );

}


function pauseTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval =
        null;


    const status =
        document.getElementById(
            "timerStatus"
        );


    if (status) {

        status.textContent =
            "Session paused.";

    }

}


function resetTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval =
        null;


    timerSeconds =
        25 * 60;


    updateTimerDisplay();


    const status =
        document.getElementById(
            "timerStatus"
        );


    if (status) {

        status.textContent =
            "Ready when you are.";

    }

}


/* =========================================
   SEARCH
========================================= */

const globalSearch =
    document.getElementById(
        "globalSearch"
    );


if (globalSearch) {

    globalSearch.addEventListener(
        "input",
        function () {

            const query =
                this.value
                    .toLowerCase()
                    .trim();


            if (!query) {

                renderModules();

                return;

            }


            const filtered =
                modules.filter(
                    module =>

                        module.name
                            .toLowerCase()
                            .includes(
                                query
                            )

                        ||

                        module.topics.some(
                            topic =>
                                topic
                                    .toLowerCase()
                                    .includes(
                                        query
                                    )
                        )

                );


            const container =
                document.getElementById(
                    "modulesGrid"
                );


            if (!container) return;


            container.innerHTML = "";


            filtered.forEach(
                module => {

                    const card =
                        document.createElement(
                            "article"
                        );


                    card.className =
                        "module-card";


                    card.innerHTML = `

                        <div
                            class="module-symbol"
                        >
                            ${module.icon}
                        </div>


                        <h2>
                            ${module.name}
                        </h2>


                        <p>
                            ${module.description}
                        </p>


                        <button
                            class="module-button"
                            onclick="
                                openModule(
                                    '${module.id}'
                                )
                            "
                        >
                            Explore Module →
                        </button>

                    `;


                    container.appendChild(
                        card
                    );

                }
            );


            showPage(
                "modules"
            );

        }
    );

}


/* =========================================
   MOBILE MENU
========================================= */

const mobileMenu =
    document.getElementById(
        "mobileMenu"
    );


if (mobileMenu) {

    mobileMenu.addEventListener(
        "click",
        () => {

            const sidebar =
                document.querySelector(
                    ".sidebar"
                );


            if (sidebar) {

                sidebar.classList.toggle(
                    "open"
                );

            }

        }
    );

}


/* =========================================
   INITIALISE APPLICATION
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateUserUI();

        renderModules();

        renderQuizzes();

        renderNotes();

        renderAssignments();

        renderProgress();

        renderFlashcard();

        updateDashboard();

        updateAssignmentStats();

        updateTimerDisplay();

    }
);
