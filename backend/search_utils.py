def search_text(text, question):

    question_words = question.lower().split()

    paragraphs = text.split("\n")

    best_match = ""
    best_score = 0

    for paragraph in paragraphs:

        score = 0

        paragraph_lower = paragraph.lower()

        for word in question_words:

            if word in paragraph_lower:
                score += 1

        if score > best_score:
            best_score = score
            best_match = paragraph

    return best_match