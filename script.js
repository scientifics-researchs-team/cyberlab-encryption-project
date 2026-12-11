const $ = (id) => document.getElementById(id);

// Mobile navigation
const menuToggle = $("menuToggle");
const mainNav = $("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

// Educational Caesar cipher demo (not suitable for real security)
function caesar(text, shift) {
  return [...text].map(char => {
    const code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCharCode((code - 65 + shift + 26) % 26 + 65);
    if (code >= 97 && code <= 122) return String.fromCharCode((code - 97 + shift + 26) % 26 + 97);
    return char;
  }).join("");
}
function getShift() {
  const value = Number($("shiftInput").value);
  return Number.isFinite(value) ? Math.min(25, Math.max(1, Math.trunc(value))) : 3;
}
$("encryptBtn").addEventListener("click", () => {
  $("resultText").textContent = caesar($("messageInput").value, getShift());
});
$("decryptBtn").addEventListener("click", () => {
  $("resultText").textContent = caesar($("messageInput").value, -getShift());
});
$("copyBtn").addEventListener("click", async () => {
  const text = $("resultText").textContent;
  try {
    await navigator.clipboard.writeText(text);
    $("copyBtn").textContent = "Copied!";
    setTimeout(() => $("copyBtn").textContent = "Copy", 1300);
  } catch {
    $("copyBtn").textContent = "Select to copy";
  }
});

// Short knowledge quiz
const questions = [
  {q:"What is the main purpose of encryption?",a:["To make data private and unreadable without the right key","To check a person's identity","To make a computer faster"],correct:0,why:"Correct! Encryption helps protect the confidentiality of information."},
  {q:"Which key must remain secret in public-key cryptography?",a:["Public key","Private key","Both keys must be hidden"],correct:1,why:"Correct! The private key must be kept secret by its owner."},
  {q:"Which is an example of multi-factor authentication?",a:["Using only a password","Using the same password twice","Using a password and a code from a trusted device"],correct:2,why:"Correct! MFA combines two or more different verification factors."}
];
let questionIndex = 0;
let score = 0;
let answered = false;
function renderQuestion() {
  const item = questions[questionIndex];
  $("questionCounter").textContent = `QUESTION ${questionIndex + 1} OF ${questions.length}`;
  $("scoreText").textContent = `SCORE: ${score}`;
  $("questionText").textContent = item.q;
  $("feedback").textContent = "Choose the best answer.";
  $("nextQuestion").disabled = true;
  $("nextQuestion").textContent = questionIndex === questions.length - 1 ? "See Results →" : "Next Question →";
  $("answers").innerHTML = "";
  answered = false;
  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    $("answers").appendChild(button);
  });
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[questionIndex];
  const buttons = [...$("answers").children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("incorrect");
  });
  if (index === item.correct) score++;
  $("scoreText").textContent = `SCORE: ${score}`;
  $("feedback").textContent = index === item.correct ? item.why : `Not quite. ${item.why}`;
  $("nextQuestion").disabled = false;
}
$("nextQuestion").addEventListener("click", () => {
  if (!answered) return;
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    $("questionCounter").textContent = "QUIZ COMPLETE";
    $("questionText").textContent = `You scored ${score} out of ${questions.length}!`;
    $("answers").innerHTML = "";
    $("feedback").textContent = score === questions.length ? "Excellent work! You understand the key ideas." : "Great effort! Review the sections above and try again.";
    $("nextQuestion").textContent = "Try Again ↻";
    $("nextQuestion").disabled = false;
    $("nextQuestion").onclick = () => { questionIndex = 0; score = 0; $("nextQuestion").onclick = null; renderQuestion(); };
  }
});
renderQuestion();

// Highlight the navigation item for the visible section
const observedSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#mainNav a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
observedSections.forEach(section => observer.observe(section));
