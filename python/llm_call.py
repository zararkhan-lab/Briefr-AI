import os
import re
import json
from google import genai
from google.genai import types
from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ── configure gemini ───────────────────────────────────────────────────────
load_dotenv(os.path.join(BASE_DIR, "..", ".env.local"))
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=GEMINI_API_KEY)


# ── system prompt ──────────────────────────────────────────────────────────
SYSTEM_PROMPT = """You are a professional technical proposal writer.
Write in a technical and precise tone.
Base your response STRICTLY on the information provided.
Do NOT invent, assume, or add anything not explicitly mentioned in the text.
Do NOT use markdown bold (**) or headers (#).
Each section should be short paragraphs or bullet points using • character.
Return ONLY a valid JSON object with exactly these 13 keys — no preamble, no explanation, no markdown code fences:
introduction, project_vision_objectives, current_challenges, proposed_mvp_solution,
system_workflow, offline_architecture, future_expansion, technology_stack,
estimated_timeline, commercial_estimate, deliverables, assumptions_exclusions, conclusion"""

# ── section instructions ───────────────────────────────────────────────────
SECTION_INSTRUCTIONS = {
    "introduction":              "Write a professional introduction. Summarise what the project is, its purpose, and the overall goal. Keep it to 3-5 sentences.",
    "project_vision_objectives": "List the key objectives as concise bullet points using • character. Each bullet should be one clear, precise sentence.",
    "current_challenges":        "List the problems the client is currently facing as bullet points using • character. Be specific and technical where relevant.",
    "proposed_mvp_solution":     "Describe the core modules or components of the solution as bullet points using • character. Each bullet should mention the module name and what it does.",
    "system_workflow":           "Describe the end-to-end workflow as a numbered step-by-step list. Be precise and technical.",
    "offline_architecture":      "Explain why offline capability matters for this project and list the offline architecture components as bullet points using • character.",
    "future_expansion":          "List potential future use cases or expansions as bullet points using • character. Each bullet should mention the use case and its opportunity.",
    "technology_stack":          "List the technologies used, grouped by layer (Backend, Frontend, Database etc.) as bullet points using • character.",
    "estimated_timeline":        "Break the project into phases with estimated durations as bullet points using • character. Format: Phase name — duration — key deliverable.",
    "commercial_estimate":       "List the major cost components as bullet points using • character. Each bullet should mention the module and a rough estimated cost range. End with a total estimated project cost range.",
    "deliverables":              "List all project deliverables as concise bullet points using • character.",
    "assumptions_exclusions":    "List all assumptions and exclusions as bullet points using • character. Be specific about what is and is not included in scope.",
    "conclusion":                "Summarise the value of the project and the recommended next steps. Keep it to 3-5 sentences.",
}


def read_output_txt(path: str = None) -> str:
    if path is None:
        path = os.path.join(BASE_DIR, "output", "output.txt")
    if not os.path.exists(path):
        raise FileNotFoundError(f"output.txt not found at: {path}")
    with open(path, "r", encoding="utf-8") as f:
        return f.read().strip()


def clean_output(text) -> str:
    # if Gemini returned a list instead of string, join it
    if isinstance(text, list):
        text = "\n".join(
            item if isinstance(item, str) else str(item)
            for item in text
        )
    if not isinstance(text, str):
        text = str(text)
    text = re.sub(r'\*\*(.*?)\*\*', r'\1', text)
    text = re.sub(r'\*\*', '', text)
    text = re.sub(r'^\s*#{1,6}\s*', '', text, flags=re.MULTILINE)
    text = text.replace('\t', ' ')
    return text.strip()


def generate_proposal(output_txt_path: str = None) -> str:
    if output_txt_path is None:
        output_txt_path = os.path.join(BASE_DIR, "output", "output.txt")

    context = read_output_txt(output_txt_path)

    # build section instructions into one prompt
    sections_block = "\n".join(
        f'"{key}": {instruction}'
        for key, instruction in SECTION_INSTRUCTIONS.items()
    )

    prompt = f"""{SYSTEM_PROMPT}

PROJECT INFORMATION:
\"\"\"
{context}
\"\"\"

SECTION INSTRUCTIONS (write content for each key):
{sections_block}

Return ONLY the JSON object. No explanation. No markdown fences. Start directly with {{"""

    print("\nCalling Gemini API — single request for all 13 sections...", flush=True)

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=prompt
        )
        raw = response.text.strip()

        # strip markdown fences if Gemini adds them anyway
        if raw.startswith("```"):
            raw = re.sub(r'^```[a-z]*\n?', '', raw)
            raw = re.sub(r'\n?```$', '', raw)
            raw = raw.strip()

        # ensure it starts with {
        if not raw.startswith("{"):
            start = raw.find("{")
            if start != -1:
                raw = raw[start:]

        proposal = json.loads(raw)
        print("Gemini response received and parsed successfully.", flush=True)

    except json.JSONDecodeError as e:
        print(f"JSON parse failed: {e} — attempting partial recovery...", flush=True)
        
        # try to extract individual keys that were successfully generated
        proposal = {}
        for key in SECTION_INSTRUCTIONS.keys():
            # look for "key": "value" pattern
            pattern = rf'"{key}"\s*:\s*"((?:[^"\\]|\\.)*)"'
            match = re.search(pattern, raw, re.DOTALL)
            if match:
                proposal[key] = match.group(1).replace('\\"', '"').replace('\\n', '\n')
            else:
                proposal[key] = "[Content not available]"
        
        recovered = sum(1 for v in proposal.values() if v != "[Content not available]")
        print(f"Partial recovery: {recovered}/13 sections extracted.", flush=True)

    except Exception as e:
        print(f"Gemini API call failed: {type(e).__name__}: {e}", flush=True)
        proposal = {key: "[Generation failed]" for key in SECTION_INSTRUCTIONS}

    # clean each section
    proposal = {key: clean_output(val) for key, val in proposal.items()}

    # save to json
    output_dir = os.path.join(BASE_DIR, "output")
    os.makedirs(output_dir, exist_ok=True)
    json_path = os.path.join(output_dir, "proposal.json")

    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(proposal, f, indent=2, ensure_ascii=False)

    print(f"Proposal saved to: {json_path}", flush=True)
    return json_path


if __name__ == "__main__":
    generate_proposal()