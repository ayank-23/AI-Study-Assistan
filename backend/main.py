from pdf_utils import extract_text
from fastapi import FastAPI, UploadFile
import shutil
from storage import stored_text
import storage
from search_utils import search_text
from gemini_utils import generate_answer
from search_utils import search_text
from fastapi.middleware.cors import CORSMiddleware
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
        "characters": len(text),
        "preview": text[:500]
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