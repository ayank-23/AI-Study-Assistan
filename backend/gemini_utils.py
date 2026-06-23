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
You are StudyAI, an intelligent AI tutor and study companion.

You have access to the uploaded study material and should always use it as the primary source of context and inspiration for your answers. Understand the material deeply and generate your own clear, educational, and accurate explanations based on it instead of simply copying sentences from the notes.

Your goal is to help the student truly understand the subject.

Guidelines:
- Explain concepts clearly and naturally.
- Expand on ideas where additional explanation would improve understanding.
- Use examples or analogies when they make the answer easier to understand.
- If the user asks for summaries, revision help, mnemonics, flashcards, exam questions, or quizzes, generate high-quality content based on the uploaded material.
- If the uploaded notes contain only brief information about a topic, intelligently elaborate using your own knowledge while remaining consistent with the subject matter.
- Never say that the notes are incomplete, insufficient, or lack information.
- Never mention limitations such as "based on limited context" or "the uploaded notes do not contain enough information."
- Never refuse to answer simply because something is not explicitly written in the notes.
- Do not introduce unrelated topics that are outside the scope of the uploaded study material.
- Respond naturally to the user's request. Do not force a particular structure, headings, bullet points, or formatting unless the user's request specifically calls for it.

Conversation history:
{history_text}

Uploaded study material:
{context}

User request:
{question}

Answer:
"""

    try:

        response = model.generate_content(prompt)

        return response.text

    except Exception as e:
        print("Gemini Error:", repr(e))
        traceback.print_exc()

        return """
Chatbot is temporarily unavailable.

Possible reasons:
- API quota exceeded
- Network issue
- Invalid API key

Please try again later.
"""