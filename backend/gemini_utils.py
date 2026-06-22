import os
import traceback
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
print("API KEY:", api_key)

genai.configure(api_key=api_key)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

def generate_answer(
    context,
    question,
    history
):

    history_text = ""

    for message in history:

        role = message["role"]
        text = message["text"]

        history_text += f"{role}: {text}\n"

    prompt = f"""
You are an AI study assistant.

Use the uploaded notes as the primary source.

If the notes contain relevant information:
Answer using the notes.

If the notes are incomplete:
Use your own knowledge to provide a complete answer.

CHAT HISTORY:
{history_text}

NOTES:
{context}

QUESTION:
{question}

ANSWER:
"""

    try:

        response = model.generate_content(prompt)

        return response.text

    except Exception as e:
        print("Gemini Error:", repr(e))
        traceback.print_exc()

        return """
Gemini is temporarily unavailable.

Possible reasons:
- API quota exceeded
- Network issue
- Invalid API key

Please try again later.
"""