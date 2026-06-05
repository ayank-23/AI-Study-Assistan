from gemini_utils import model
import json

def generate_quiz(text):

    prompt = f"""
Generate 5 multiple choice questions from these notes.

IMPORTANT:
Return ONLY raw JSON.
Do not use markdown.
Do not use ```json.
Do not add explanations.

Format:

[
  {{
    "question": "...",
    "options": [
      "...",
      "...",
      "...",
      "..."
    ],
    "answer": "..."
  }}
]

NOTES:
{text[:12000]}
"""

    try:

        response = model.generate_content(
            prompt
        )

        print(response.text)

        quiz_text = response.text

        quiz_text = quiz_text.replace(
            "```json",
            ""
        )

        quiz_text = quiz_text.replace(
            "```",
            ""
        )

        quiz_text = quiz_text.strip()

        return json.loads(quiz_text)

    except Exception as e:

        print("Gemini Error:", e)

        return [
            {
                "question":
                "What is Backtracking?",

                "options": [
                    "Sorting Algorithm",
                    "Problem Solving Technique",
                    "Database",
                    "Operating System"
                ],

                "answer":
                "Problem Solving Technique"
            }
        ]