import { allQuestion,myQuiz} from "./index.js";

class Question {
  constructor(index) {
    this.index = index;
    this.category = allQuestion[index].category;
    this.correct_answer = allQuestion[index].correct_answer;
    this.difficulty = allQuestion[index].difficulty;
    this.incorrect_answers = allQuestion[index].incorrect_answers;
    this.question = allQuestion[index].question;
    this.type = allQuestion[index].type;
    this.flag = true;
  }

  getAllAnswers() {
    let allAnswers = [...this.incorrect_answers, this.correct_answer];
    return allAnswers.sort();
  }

  display() {
    const cartona = `
    <div
      class="question shadow-lg col-lg-6 p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3 animate__animated animate__bounceIn"
    >
      <div class="w-100 d-flex justify-content-between">
        <span class="btn btn-category">${this.category}</span>
        <span class="fs-6 btn btn-questions"> ${this.index + 1} / ${
      allQuestion.length
    }</span>
      </div>
      <h2 class="text-capitalize h4 text-center">${this.question}</h2>  
      <ul class="choices w-100 list-unstyled m-0 d-flex flex-wrap text-center">
        ${this.getAllAnswers()
          .map((li) => `<li>${li}</li>`)
          .join("")}
      </ul>
      <h2 class="text-capitalize text-center score-color h3 fw-bold"><i class="bi bi-emoji-laughing"></i> Score: ${
        myQuiz.score
      } </h2>        
    </div>
  `;
    myRow.innerHTML = cartona;
    let choices = document.querySelectorAll(".choices li"); // node list
    choices.forEach((li) => {
      li.addEventListener("click", () => {
        // console.log(li);
        this.checkCorrectAnswer(li);
        this.getNextQuestion();
      });
    });
    //   console.log(choices);
  }

  checkCorrectAnswer(li) {
    if (this.flag) {
      this.flag = false;
      if (li.innerHTML === this.correct_answer) {
        // console.log("correct");
        myQuiz.score++;
        li.classList.add("correct", "animate__animated", "animate__pulse");
      } else {
        // console.log("worng");
        li.classList.add("wrong", "animate__animated", "animate__shakeX");
      }
    }
  }

  // 0 1 2 3

  getNextQuestion() {
    // setTimeout(function(){},2000);
    setTimeout(() => {
      this.index++;
      if (this.index < allQuestion.length) {
        let nextQuestion = new Question(this.index);
        nextQuestion.display();
      } else {
        // console.log("end");
        myRow.innerHTML =  myQuiz.showResult();
        // document.querySelector(".again").addEventListener("click",function(){
        //     window.location.reload();
        // });
      }
    }, 2000);
  }
}

export default Question;