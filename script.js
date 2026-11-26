
// Get HTML Elements

let startBtn = document.getElementById("startBtn");
let interviewSetup = document.getElementById("interviewSetup");

let role = document.getElementById("role");
let continueBtn = document.getElementById("continueBtn");
let message = document.getElementById("message");

let questionSection = document.getElementById("questionSection");
let roleTitle = document.getElementById("roleTitle");
let questionNumber = document.getElementById("questionNumber");
let questionText = document.getElementById("questionText");

let answer = document.getElementById("answer");
let submitBtn = document.getElementById("submitBtn");
let nextBtn = document.getElementById("nextBtn");
let answerMessage = document.getElementById("answerMessage");

let resultSection = document.getElementById("resultSection");
let score = document.getElementById("score");
let correctAnswer = document.getElementById("correctAnswer");
let explanation = document.getElementById("explanation");
let feedback = document.getElementById("feedback");


// Interview Questions and Answers

let questions = {

    "Java Developer": [
        {
            question: "What is Java?",
            answer: "Java is a high-level, object-oriented, platform-independent programming language.",
            explanation: "Java is used to develop web, mobile and enterprise applications. Java programs run on the Java Virtual Machine (JVM).",
            keywords: ["programming language", "object-oriented", "platform-independent"]
        },
        {
            question: "What is OOP?",
            answer: "OOP stands for Object-Oriented Programming. It is a programming approach based on classes and objects.",
            explanation: "OOP helps organize code using objects. Its four main principles are encapsulation, inheritance, polymorphism and abstraction.",
            keywords: ["object-oriented", "classes", "objects"]
        },
        {
            question: "What is the difference between JDK and JRE?",
            answer: "JDK is used to develop Java programs. JRE provides the environment to run Java programs.",
            explanation: "JDK includes development tools and the JRE. JRE contains the JVM and libraries needed to run Java applications.",
            keywords: ["development", "run", "java runtime"]
        }
    ],

    "Python Developer": [
        {
            question: "What is Python?",
            answer: "Python is a high-level, interpreted, general-purpose programming language.",
            explanation: "Python is known for its simple syntax. It is used in web development, automation, data science and AI.",
            keywords: ["programming language", "interpreted", "high-level"]
        },
        {
            question: "What are Python data types?",
            answer: "Python data types include int, float, string, boolean, list, tuple, set and dictionary.",
            explanation: "Data types define what kind of value a variable stores.",
            keywords: ["int", "float", "string", "list"]
        },
        {
            question: "What is a function in Python?",
            answer: "A function is a reusable block of code that performs a specific task.",
            explanation: "Functions are created using the def keyword in Python.",
            keywords: ["reusable", "block of code", "def"]
        }
    ],

    "Frontend Developer": [
        {
            question: "What is HTML?",
            answer: "HTML stands for HyperText Markup Language. It is used to structure web pages.",
            explanation: "HTML defines elements such as headings, paragraphs, images, links and buttons.",
            keywords: ["hypertext markup language", "structure", "web pages"]
        },
        {
            question: "What is CSS?",
            answer: "CSS stands for Cascading Style Sheets. It is used to style web pages.",
            explanation: "CSS controls colors, fonts, spacing, layouts and responsive design.",
            keywords: ["cascading style sheets", "style", "design"]
        },
        {
            question: "What is JavaScript?",
            answer: "JavaScript is a programming language used to make web pages interactive.",
            explanation: "JavaScript handles button clicks, form validation and dynamic webpage updates.",
            keywords: ["programming language", "interactive", "web pages"]
        }
    ]

};


// Current Question Number

let currentQuestion = 0;


// Start Interview

startBtn.addEventListener("click", function() {

    interviewSetup.style.display = "block";

});


// Continue Button

continueBtn.addEventListener("click", function() {

    let selectedRole = role.value;

    if (selectedRole === "") {

        message.textContent = "Please select an interview role.";

    } else {

        interviewSetup.style.display = "none";
        questionSection.style.display = "block";

        roleTitle.textContent = selectedRole + " Interview";

        currentQuestion = 0;

        showQuestion();

    }

});


// Display Question

function showQuestion() {

    let selectedRole = role.value;

    questionNumber.textContent =
        "Question " + (currentQuestion + 1);

    questionText.textContent =
        questions[selectedRole][currentQuestion].question;

    answer.value = "";

    answerMessage.textContent = "";

    resultSection.style.display = "none";

    submitBtn.style.display = "inline-block";

    nextBtn.style.display = "none";

}


// Evaluate Answer

submitBtn.addEventListener("click", function() {

    let userAnswer = answer.value.toLowerCase().trim();

    if (userAnswer === "") {

        answerMessage.textContent = "Please enter your answer.";

        return;

    }

    let selectedRole = role.value;

    let correctData =
        questions[selectedRole][currentQuestion];

    let matchedKeywords = 0;

    for (let keyword of correctData.keywords) {

        if (userAnswer.includes(keyword.toLowerCase())) {

            matchedKeywords++;

        }

    }

    let calculatedScore = Math.round(
        (matchedKeywords / correctData.keywords.length) * 10
    );

    score.textContent = "Your Score: " + calculatedScore + "/10";

    correctAnswer.textContent = correctData.answer;

    explanation.textContent = correctData.explanation;

    if (calculatedScore >= 7) {

        feedback.textContent =
            "Excellent! Your answer contains important points. Keep it up!";

    } else if (calculatedScore >= 4) {

        feedback.textContent =
            "Good attempt! Read the correct answer and improve your explanation.";

    } else {

        feedback.textContent =
            "Keep practising! Study the correct answer and try again.";

    }

    answerMessage.textContent = "Answer evaluated successfully!";

    resultSection.style.display = "block";

    submitBtn.style.display = "none";

    nextBtn.style.display = "inline-block";

});


// Next Question

nextBtn.addEventListener("click", function() {

    currentQuestion++;

    let selectedRole = role.value;

    if (currentQuestion < questions[selectedRole].length) {

        showQuestion();

    } else {

        questionNumber.textContent = "Interview Completed";

        questionText.textContent =
            "Congratulations! You completed all interview questions.";

        answer.style.display = "none";

        resultSection.style.display = "none";

        answerMessage.textContent = "Well done!";

        submitBtn.style.display = "none";

        nextBtn.style.display = "none";

    }

});
