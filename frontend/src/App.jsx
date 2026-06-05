import { useState } from "react"

function App() {

  const [question, setQuestion] = useState("")
  const [file, setFile] = useState(null)

  const [topics, setTopics] = useState("")
  const [notes, setNotes] = useState("")

  const [chatHistory, setChatHistory] = useState([])

  const [quiz, setQuiz] = useState([])
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [score, setScore] = useState(null)
  const [quizFeedback, setQuizFeedback] = useState([])

  const [loadingTopics, setLoadingTopics] = useState(false)
  const [loadingNotes, setLoadingNotes] = useState(false)
  const [loadingQuiz, setLoadingQuiz] = useState(false)
  const [loadingAnswer, setLoadingAnswer] = useState(false)

  async function uploadPDF() {

    if (!file) {
      alert("Please select a PDF first")
      return
    }

    const formData = new FormData()

    formData.append("file", file)

    const response = await fetch(
      "http://127.0.0.1:8000/upload",
      {
        method: "POST",
        body: formData
      }
    )

    const data = await response.json()

    console.log(data)

    alert("PDF uploaded successfully!")
  }

  async function generateTopics() {

  setLoadingTopics(true)

  const response = await fetch(
    "http://127.0.0.1:8000/topics"
  )

  const data = await response.json()

  setTopics(data.topics)

  setLoadingTopics(false)
}

  async function generateNotes(topic) {

  setLoadingNotes(true)

  const response = await fetch(
    `http://127.0.0.1:8000/notes?topic=${topic}`
  )

  const data = await response.json()

  setNotes(data.notes)

  setLoadingNotes(false)
}

  async function askQuestion() {
    setLoadingAnswer(true)

    const response = await fetch(
      `http://127.0.0.1:8000/ask?question=${question}`
    )

    const data = await response.json()
    

    setChatHistory([
      ...chatHistory,
      {
        role: "user",
        text: question
      },
      {
        role: "assistant",
        text: data.answer
      }
    ])
    setLoadingAnswer(false)

    setQuestion("")
  }

  async function generateQuiz() {

  setLoadingQuiz(true)

  const response = await fetch(
    "http://127.0.0.1:8000/quiz"
  )

  const data = await response.json()

  setQuiz(data.quiz)

  setSelectedAnswers({})
  setScore(null)
  setQuizFeedback([])

  setLoadingQuiz(false)
}

  function submitQuiz() {

    let correct = 0

    const feedback = []

    quiz.forEach((question, index) => {

      const userAnswer =
        selectedAnswers[index]

      const isCorrect =
        userAnswer === question.answer

      if (isCorrect) {
        correct++
      }

      feedback.push({
        question: question.question,
        userAnswer,
        correctAnswer: question.answer,
        isCorrect
      })
    })

    setScore(correct)
    setQuizFeedback(feedback)
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "50px auto",
        padding: "20px"
      }}
    >

      <h1>AI Study Assistant</h1>

      {/* Upload Section */}

      <input
        type="file"
        onChange={(event) =>
          setFile(event.target.files[0])
        }
      />

      <button
        onClick={uploadPDF}
        style={{
          marginLeft: "10px",
          padding: "10px"
        }}
      >
        Upload PDF
      </button>

      <button
        onClick={generateTopics}
        style={{
          marginLeft: "10px",
          padding: "10px"
        }}
      >
        Generate Topics
      </button>

      {
  loadingTopics &&
  <p>Generating Topics...</p>
}

      <hr />

      {/* Topics */}

      <h3>Topics Found</h3>

      {
        topics
          .split("\n")
          .filter(topic => topic.trim() !== "")
          .map((topic, index) => (

            <button
              key={index}
              onClick={() =>
                generateNotes(topic)
              }
              style={{
                display: "block",
                margin: "10px 0",
                padding: "10px"
              }}
            >
              {topic}
            </button>

          ))
      }

      <hr />

      {/* Notes */}

      <h3>Study Notes</h3>

      {
  loadingNotes &&
  <p>Generating Notes...</p>
}

      <pre>{notes}</pre>

      <hr />

      {/* Quiz */}

      <h3>Quiz</h3>

      <button
        onClick={generateQuiz}
        style={{
          padding: "10px",
          marginBottom: "20px"
        }}
      >
        Generate Quiz
      </button>

      {
  loadingQuiz &&
  <p>Generating Quiz...</p>
}

      {
        quiz.map((q, index) => (

          <div
            key={index}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "20px"
            }}
          >

            <h4>
              Question {index + 1}
            </h4>

            <p>{q.question}</p>

            {
              q.options.map((option, i) => (

                <div key={i}>

                  <input
                    type="radio"
                    name={`question-${index}`}
                    checked={
                      selectedAnswers[index] === option
                    }
                    onChange={() =>
                      setSelectedAnswers({
                        ...selectedAnswers,
                        [index]: option
                      })
                    }
                  />

                  {option}

                </div>

              ))
            }

          </div>

        ))
      }

      {
        quiz.length > 0 && (

          <button
            onClick={submitQuiz}
            style={{
              padding: "10px"
            }}
          >
            Submit Quiz
          </button>

        )
      }

      {
        score !== null && (

          <div>

            <h3>
              Score: {score}/{quiz.length}
            </h3>

            {
              quizFeedback.map((item, index) => (

                <div
                  key={index}
                  style={{
                    border: "1px solid gray",
                    padding: "10px",
                    marginTop: "10px"
                  }}
                >

                  <h4>
                    {item.question}
                  </h4>

                  <p>
                    {
                      item.isCorrect
                        ? "✓ Correct"
                        : "✗ Incorrect"
                    }
                  </p>

                  {
                    !item.isCorrect && (
                      <>
                        <p>
                          Your Answer:
                          {" "}
                          {item.userAnswer}
                        </p>

                        <p>
                          Correct Answer:
                          {" "}
                          {item.correctAnswer}
                        </p>
                      </>
                    )
                  }

                </div>

              ))
            }

          </div>

        )
      }

      <hr />

      {/* Chat */}

      <h3>Ask Questions</h3>

      <input
        type="text"
        placeholder="Ask a question"
        value={question}
        onChange={(event) =>
          setQuestion(event.target.value)
        }
        style={{
          width: "300px",
          padding: "10px"
        }}
      />

      <button
        onClick={askQuestion}
        style={{
          marginLeft: "10px",
          padding: "10px"
        }}
      >
        Ask
      </button>

      {
  loadingAnswer &&
  <p>Thinking...</p>
}

      <div
        style={{
          marginTop: "20px"
        }}
      >

        {
          chatHistory.map((message, index) => (

            <div
              key={index}
              style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px"
              }}
            >

              <strong>
                {
                  message.role === "user"
                    ? "You"
                    : "AI"
                }
              </strong>

              <p>
                {message.text}
              </p>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default App