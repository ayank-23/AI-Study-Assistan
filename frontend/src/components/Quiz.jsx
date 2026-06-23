import { useState } from "react";
import { ClipboardCheck,CheckCheck} from "lucide-react";

function Quiz({ setPage }) {
  const [quiz, setQuiz] = useState([]);
  const [loadingQuiz, setLoadingQuiz] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswers, setSelectedAnswers] = useState({});

  const [submitted, setSubmitted] = useState(false);

  const [score, setScore] = useState(null);

  const [improvementTopics, setImprovementTopics] =
    useState([]);

  async function generateQuiz() {
    setLoadingQuiz(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/quiz"
      );

      const data = await response.json();

      setQuiz(data.quiz || []);

      setCurrentQuestion(0);
      setSelectedAnswers({});
      setSubmitted(false);
      setScore(null);
      setImprovementTopics([]);
    } catch (err) {
      console.error(err);
      alert("Failed to generate quiz");
    }

    setLoadingQuiz(false);
  }

  function submitQuiz() {
    let correct = 0;

    const weakTopics = [];

    quiz.forEach((q, index) => {
      const userAnswer =
        selectedAnswers[index];

      if (userAnswer === q.answer) {
        correct++;
      } else {
        if (q.topic) {
          weakTopics.push(q.topic);
        }
      }
    });

    setScore(correct);

    setImprovementTopics(
      [...new Set(weakTopics)]
    );

    setSubmitted(true);
  }

  const q = quiz[currentQuestion];

  return (
    <div>

      <h1 className="page-title">
  <ClipboardCheck size={52} />
  <span>AI Quiz</span>
</h1>

      {!quiz.length && (
        <button
          className="primary-btn"
          onClick={generateQuiz}
        >
          Generate 20 Question Quiz
        </button>
      )}

      {loadingQuiz && (
        <div className="loading-box">
          <div className="spinner"></div>
          <p>Generating AI Quiz...</p>
        </div>
      )}

      {quiz.length > 0 && !submitted && (

        <>

          {/* Progress */}

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${
                  ((currentQuestion + 1) /
                    quiz.length) *
                  100
                }%`,
              }}
            ></div>

          </div>

          <p>

            Question

            {" "}

            {currentQuestion + 1}

            {" / "}

            {quiz.length}

          </p>

          <div className="quiz-card">

            <h2>

              {q.question}

            </h2>

            {

              q.options.map(
                (
                  option,
                  index
                ) => (

                  <label
                    key={index}
                    className="option-card"
                  >

                    <input
                      type="radio"
                      checked={
                        selectedAnswers[
                          currentQuestion
                        ] === option
                      }

                      onChange={() =>
                        setSelectedAnswers({
                          ...selectedAnswers,

                          [currentQuestion]:
                            option,
                        })
                      }
                    />

                    {option}

                  </label>

                )
              )

            }

          </div>

         <div className="nav-buttons">
  <button
    className="quiz-nav-btn"
    disabled={currentQuestion === 0}
    onClick={() => setCurrentQuestion(currentQuestion - 1)}
  >
    ← Previous
  </button>

  {currentQuestion === quiz.length - 1 ? (
    <button
      className="quiz-nav-btn primary"
      disabled={selectedAnswers[currentQuestion] == null}
      onClick={submitQuiz}
    >
      Submit Quiz ✓
    </button>
  ) : (
    <button
      className="quiz-nav-btn primary"
      disabled={selectedAnswers[currentQuestion] == null}
      onClick={() => setCurrentQuestion(currentQuestion + 1)}
    >
      Next →
    </button>
  )}
</div>

        </>

      )}

            {/* RESULTS SCREEN */}

      {submitted && (
        <div className="results-card">
          <div className="quiz-complete-header">
          <CheckCheck size={60} />
          <span>Quiz Completed!</span>
          </div>

          <h2>
   Score: {score}/{quiz.length} (
  {Math.round((score / quiz.length) * 100)}%)
</h2>

          {improvementTopics.length > 0 ? (
            <>
              <h3>📚 Topics to Improve</h3>

              <ul className="topics-list">
                {improvementTopics.map((topic, index) => (
                  <li key={index}>{topic}</li>
                ))}
              </ul>
            </>
          ) : (
            <h3>🏆 Perfect Score! Amazing job!</h3>
          )}

          <hr style={{ margin: "25px 0" }} />

          <h2>📝 Review Incorrect Questions</h2>

          {quiz.map((q, index) => {
            const userAnswer = selectedAnswers[index];

            if (userAnswer === q.answer) return null;

            return (
              <div
                key={index}
                className="review-card"
              >
                <h3>
                  Question {index + 1}
                </h3>

                <p>
                  <strong>Question:</strong>
                  {" "}
                  {q.question}
                </p>

                <p style={{ color: "#ef4444" }}>
                  <strong>Your Answer:</strong>
                  {" "}
                  {userAnswer || "Not Answered"}
                </p>

                <p style={{ color: "#22c55e" }}>
                  <strong>Correct Answer:</strong>
                  {" "}
                  {q.answer}
                </p>

                {q.topic && (
                  <p>
                    <strong>Topic:</strong>
                    {" "}
                    {q.topic}
                  </p>
                )}
              </div>
            );
          })}

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginTop: "30px",
              flexWrap: "wrap",
            }}
          >
            <button
              className="primary-btn"
              onClick={() => setPage("topics")}
            >
              📖 Review Notes
            </button>

            <button
              className="primary-btn"
              onClick={generateQuiz}
            >
              🔄 Generate New Quiz
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Quiz;