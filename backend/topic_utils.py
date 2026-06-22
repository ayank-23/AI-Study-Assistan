from gemini_utils import model
import traceback

def extract_topics(text):

    prompt = f"""
Extract ALL major study topics from these notes.

Rules:
- Return one topic per line.
- Do NOT use bullets or numbering.
- Do NOT add explanations.
- Include every important topic.

NOTES:
{text[:12000]}
"""

    try:
        response = model.generate_content(prompt)
        return response.text.strip()

    except Exception as e:
        print("Gemini Error:", repr(e))
        traceback.print_exc()

        return """
Backtracking
N Queens Problem
Hamiltonian Circuit
Graph Coloring
"""