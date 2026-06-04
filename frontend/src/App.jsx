import { useState } from "react"

function App() {

  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")

  async function askQuestion() {

  console.log("Sending request")

  const response = await fetch(
    `http://127.0.0.1:8000/ask?question=${question}`
  )

  console.log("Response status:", response.status)

  const data = await response.json()

  console.log(data)

  setAnswer(data.answer)
}

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "50px auto",
        padding: "20px"
      }}
    >
      <h1>AI Study Assistant</h1>

      <input type="file" />

      <br />
      <br />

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

      <p>
        Current Question: {question}
      </p>

      <h3>Answer</h3>

<p>{answer}</p>

    </div>
  )
}

export default App