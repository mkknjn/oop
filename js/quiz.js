import { allQuestion , myQuiz} from "./index.js";

class Quiz {
  constructor(category, difficulty, questionsNumber) {
    this.category = category;
    this.difficulty = difficulty;
    this.questionsNumber = questionsNumber;
    this.score = 0;
  }
  showResult() {
    return `
      <div
        class="question shadow-lg col-lg-12  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3"
      >
        <h2 class="mb-0">${myQuiz.score == allQuestion.length ? `Congratulations 🎉` : `Your score is ${myQuiz.score}`}</h2>
        <a href="index.html" class="again btn btn-primary rounded-pill"><i class="bi bi-arrow-repeat"></i> Try Again</a>
      </div>
    `;
  }

  getUrl() {
    return `https://opentdb.com/api.php?amount=${this.questionsNumber}&category=${this.category}&difficulty=${this.difficulty}`;
  }

  async getData() {
    let request = await fetch(this.getUrl(), { method: "GET" });

    let response = await request.json();

    return response.results;
  }
}

export default Quiz;