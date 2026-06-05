import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

def generate_answer(context, question):

    prompt = f"""
You are an AI study assistant.

Use only the provided notes.

If the notes contain the answer:
- Explain clearly.
- Use complete sentences.
- Give examples if possible.

If the notes do not contain the answer:
Say "The answer is not available in the uploaded notes."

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

        print("Gemini Error:", e)

        return """
Gemini is temporarily unavailable.

Possible reasons:
- API quota exceeded
- Network issue
- Invalid API key

Please try again later.
"""