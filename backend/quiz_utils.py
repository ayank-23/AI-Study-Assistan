import traceback

from gemini_utils import model
import json

def generate_quiz(text):

    prompt = f"""
Generate EXACTLY 20 multiple-choice questions from these notes.

Return ONLY a valid JSON array.

Each object in the array must have these fields:
- "question"
- "options" (an array of exactly 4 strings)
- "answer"
- "topic"

Do not include markdown or code fences.
Do not include explanations.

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
        print("Gemini Error:", repr(e))
        traceback.print_exc()

        return [
    {
        "question": "What is Backtracking?",
        "options": [
            "Sorting Algorithm",
            "Problem Solving Technique",
            "Database",
            "Operating System"
        ],
        "answer": "Problem Solving Technique",
        "topic": "Backtracking"
    }
]