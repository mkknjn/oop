import Quiz from "./quiz.js";
import Question from "./questions.js";

const categoryMenu = document.querySelector("#categoryMenu");
const difficultyOptions = document.querySelector("#difficultyOptions");
const questionsNumber = document.querySelector("#questionsNumber");
const startQuiz = document.querySelector("#startQuiz");
const form = document.querySelector("#quizOptions");
const myRow = document.querySelector("#myRow");

export let allQuestion = [];
export let myQuiz;

startQuiz.addEventListener("click", async function () {
 
  myQuiz = new Quiz(
    categoryMenu.value,
    difficultyOptions.value,
    questionsNumber.value
  );
 

  allQuestion = await myQuiz.getData();

  console.log(allQuestion);

  form.classList.replace("d-flex", "d-none");

  let firstQuetion = new Question(0);

  firstQuetion.display();
});




