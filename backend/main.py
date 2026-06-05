from pydoc_data.topics import topics

from pdf_utils import extract_text
from fastapi import FastAPI, UploadFile
import shutil
from storage import stored_text
import storage
from search_utils import search_text
from gemini_utils import generate_answer
from search_utils import search_text
from fastapi.middleware.cors import CORSMiddleware
from topic_utils import extract_topics
from notes_utils import generate_notes

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "AI Study Assistant Backend Running"
    }

@app.post("/upload")
async def upload_pdf(file: UploadFile):

    filepath = f"uploads/{file.filename}"

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    text = extract_text(filepath)

    storage.stored_text = text

    return {
        "filename": file.filename,
        "status": "uploaded successfully"
    }

@app.get("/topics")
def get_topics():

    text = storage.stored_text

    if not text:
        return {
            "error": "No PDF uploaded"
        }

    topics = extract_topics(text)

    storage.stored_topics = topics

    return {
        "topics": topics
    }

@app.get("/notes")
def get_notes(topic: str):

    text = storage.stored_text

    if not text:
        return {
            "notes": "No PDF uploaded"
        }

    notes = generate_notes(
        text,
        topic
    )

    return {
        "notes": notes
    }

@app.get("/quiz")
def generate_quiz():

    return {
        "quiz": [
            {
                "question": "What is Backtracking?",
                "options": [
                    "Sorting Algorithm",
                    "Problem Solving Technique",
                    "Database",
                    "Operating System"
                ],
                "answer": "Problem Solving Technique"
            },
            {
                "question": "Which problem uses Backtracking?",
                "options": [
                    "N Queens",
                    "Merge Sort",
                    "Binary Search",
                    "Heap Sort"
                ],
                "answer": "N Queens"
            }
        ]
    }

@app.get("/ask")
def ask(question: str):

    text = storage.stored_text

    if not text:
        return {
            "error": "No PDF uploaded"
        }

    best_match = search_text(text, question)

    context = search_text(
    text,
    question
    )

    answer = generate_answer(
    context,
    question
    )

    return {
    "question": question,
    "answer": answer
    }