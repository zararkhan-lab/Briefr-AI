import os
import sys
import fitz
from docx import Document
import pytesseract
from PIL import Image

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"


def extract_from_txt(file_path: str) -> str:
    with open(file_path, "r", encoding="utf-8") as f:
        return f.read().strip()


def extract_from_docx(file_path: str) -> str:
    doc = Document(file_path)
    extracted_lines = []

    for para in doc.paragraphs:
        if para.text.strip():
            extracted_lines.append(para.text.strip())

    for table in doc.tables:
        for row in table.rows:
            row_text = " | ".join(
                cell.text.strip()
                for cell in row.cells
                if cell.text.strip()
            )
            if row_text:
                extracted_lines.append(row_text)

    return "\n".join(extracted_lines)


def extract_from_pdf(file_path: str) -> str:
    doc = fitz.open(file_path)
    extracted_lines = []

    for page in doc:
        text = page.get_text().strip()
        if text:
            extracted_lines.append(text)

    doc.close()
    return "\n\n".join(extracted_lines)


def extract_from_png(file_path: str) -> str:
    image = Image.open(file_path)
    text = pytesseract.image_to_string(image)
    return text.strip()


def process_folder(folder_path: str) -> str:
    folder_path = os.path.abspath(folder_path)

    if not os.path.exists(folder_path):
        raise FileNotFoundError(f"Folder not found: {folder_path}")

    if not os.path.isdir(folder_path):
        raise NotADirectoryError(f"Path is not a folder: {folder_path}")

    files = sorted(os.listdir(folder_path))
    master_chunks = []
    processed_files = []

    for filename in files:
        if filename == "output.txt":
            continue

        file_path = os.path.join(folder_path, filename)

        if not os.path.isfile(file_path):
            continue

        ext = os.path.splitext(filename)[1].lower()

        try:
            if ext == ".txt":
                text = extract_from_txt(file_path)
            elif ext == ".docx":
                text = extract_from_docx(file_path)
            elif ext == ".pdf":
                text = extract_from_pdf(file_path)
            elif ext in [".png", ".jpg", ".jpeg"]:
                text = extract_from_png(file_path)
            else:
                continue

            if text.strip():
                master_chunks.append(f"--- {filename} ---\n{text}")
                processed_files.append(file_path)

        except Exception as e:
            print(f"Failed processing {filename}: {e}", flush=True)

    if not master_chunks:
        print("No supported files found in folder.", flush=True)
        return None

    final_text = "\n\n".join(master_chunks)

    # output folder is always inside python/output/
    output_dir = os.path.join(BASE_DIR, "output")
    os.makedirs(output_dir, exist_ok=True)

    output_path = os.path.join(output_dir, "output.txt")

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(final_text)

    print(f"\nDone. {len(master_chunks)} file(s) processed.", flush=True)
    print(f"Output saved to: {output_path}", flush=True)

    return output_path


sys.stdout.reconfigure(encoding="utf-8", errors="ignore")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        file_path = sys.argv[1]
        ext = os.path.splitext(file_path)[1].lower()

        # if ext == ".txt":
        #     print(extract_from_txt(file_path))
        # elif ext == ".docx":
        #     print(extract_from_docx(file_path))
        # elif ext == ".pdf":
        #     print(extract_from_pdf(file_path))
        # elif ext in [".png", ".jpg", ".jpeg"]:
        #     print(extract_from_png(file_path))