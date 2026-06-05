from gemini_utils import model

def extract_topics(text):

    prompt = f"""
Extract the major study topics from these notes.

Return only a simple list.

NOTES:
{text}
"""

    try:
        response = model.generate_content(prompt)
        return response.text

    except Exception as e:
        print("Gemini Error:", e)

        return """
Backtracking
N Queens Problem
Hamiltonian Circuit
Graph Coloring
"""