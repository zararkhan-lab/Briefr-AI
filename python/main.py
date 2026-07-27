import os
import sys
import json
import argparse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from tool import process_folder
from llm_call import generate_proposal
from doc_builder import build_doc

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def run_pipeline(uploads_folder: str):
    print(f"Processing folder: {uploads_folder}", flush=True)

    txt_path = process_folder(uploads_folder)
    if not txt_path:
        print("No files found.", flush=True)
        sys.exit(1)

    json_path = generate_proposal(txt_path)
    doc_path = build_doc(json_path)

    # write success status for frontend polling
    status_path = os.path.join(BASE_DIR, "output", "status.json")
    with open(status_path, "w") as f:
        json.dump({"status": "complete", "error": None}, f)

    print("Pipeline complete.", flush=True)
    return doc_path


if __name__ == "__main__":
    default_uploads = os.path.abspath(
        os.path.join(BASE_DIR, '..', 'uploads')
    )

    parser = argparse.ArgumentParser()
    parser.add_argument('--folder', type=str, default=default_uploads)
    args = parser.parse_args()

    folder = os.path.abspath(args.folder)
    run_pipeline(folder)