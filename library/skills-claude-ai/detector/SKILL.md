---
name: detector
description: Scan a document (CV, resume, form, report or any Word, PDF or text file) for hidden content - white-on-white or invisible text, micro-size fonts, off-page text, zero-width characters and hidden Word text. Use when the owner asks to check a document for hidden text, invisible keywords or content that a reader would not see.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Hidden content detector

Report what is hidden, with evidence. Do not judge the author or the person.

## Checks

1. **Invisible text:** text coloured the same as its background, or colour near white on a white page.
2. **Micro text:** font size below 4 points.
3. **Off-page text:** text placed outside the printable page area.
4. **Zero-width characters:** zero-width spaces and joiners inside words, which hide or split keywords.
5. **Hidden Word text:** text with the hidden property set, or in comments, or in text boxes outside the body.
6. **Repeated keywords:** the same term many times in invisible or tiny text.

## Output

A table: check, location (page, paragraph or XML part), the text found (shortened), and why it is a concern. Then a one-line overall result: no hidden content found, or the number of findings.

## Rules

- Report only what the file shows. Do not infer intent.
- Never edit or "clean" the original file. Work on a copy.
- Where the file could not be read in full, say which part was not checked.
