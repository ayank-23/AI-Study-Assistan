import traceback

from gemini_utils import model

def generate_notes(text, topic):

    prompt = f"""
You are an expert study assistant.

Generate concise exam-oriented notes for:

TOPIC:
{topic}

NOTES:
{text}

Instructions:
- Use bullet points
- Explain important concepts
- Mention definitions
- Mention applications if relevant
- Keep notes easy to revise before exams
"""

    try:
        response = model.generate_content(prompt)
        return response.text

    except Exception as e:
        print("Gemini Error:", repr(e))
        traceback.print_exc()

        return f"""
Summary for {topic}

• Important concept
• Frequently asked in exams
• Revise carefully
"""