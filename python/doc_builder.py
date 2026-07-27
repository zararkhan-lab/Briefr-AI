import os
import json
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


# ── helpers ────────────────────────────────────────────────────────────────

def add_horizontal_rule(doc):
    p = doc.add_paragraph()
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), '6')
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), 'CCCCCC')
    pBdr.append(bottom)
    pPr.append(pBdr)
    return p


def add_cover_page(doc, title="Project Proposal"):
    doc.add_paragraph()
    doc.add_paragraph()
    doc.add_paragraph()

    t = doc.add_paragraph()
    t.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = t.add_run(title)
    run.bold = True
    run.font.size = Pt(28)
    run.font.color.rgb = RGBColor(0x1F, 0x49, 0x7D)

    sub = doc.add_paragraph()
    sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subrun = sub.add_run("Technical Proposal")
    subrun.font.size = Pt(14)
    subrun.font.color.rgb = RGBColor(0x44, 0x72, 0xC4)

    doc.add_paragraph()
    add_horizontal_rule(doc)
    doc.add_paragraph()

    notice = doc.add_paragraph()
    notice.alignment = WD_ALIGN_PARAGRAPH.CENTER
    nr = notice.add_run(
        "The information contained within this proposal is confidential "
        "and intended solely for evaluation purposes."
    )
    nr.font.size = Pt(9)
    nr.font.color.rgb = RGBColor(0x80, 0x80, 0x80)
    nr.italic = True

    doc.add_page_break()


def add_toc(doc):
    doc.add_heading("Table of Contents", level=1)
    toc_items = [
        "1. Introduction",
        "2. Project Vision & Objectives",
        "3. Current Challenges",
        "4. Proposed MVP Solution",
        "5. System Workflow",
        "6. Offline Architecture Considerations",
        "7. Future Expansion Opportunities",
        "8. Technology Stack",
        "9. Estimated Delivery Timeline",
        "10. Team Structure & Expertise",
        "11. Commercial Estimate",
        "12. Deliverables",
        "13. Payment Terms",
        "14. Assumptions & Exclusions",
        "15. Conclusion",
    ]
    for item in toc_items:
        p = doc.add_paragraph(item)
        p.paragraph_format.left_indent = Inches(0.3)
        p.runs[0].font.size = Pt(11)

    doc.add_page_break()


def add_section_heading(doc, text):
    heading = doc.add_heading(text, level=1)
    run = heading.runs[0]
    run.font.color.rgb = RGBColor(0x1F, 0x49, 0x7D)
    run.font.size = Pt(14)
    return heading


def parse_and_add_content(doc, content: str):
    lines = content.split('\n')

    for line in lines:
        line = line.strip()
        if not line:
            continue

        if line.startswith(('•', '*', '-', '+')):
            text = line.lstrip('•*-+ ').strip()
            p = doc.add_paragraph(style='List Bullet')
            p.add_run(text).font.size = Pt(11)

        elif len(line) > 2 and line[0].isdigit() and line[1] in '.):':
            text = line[2:].strip()
            p = doc.add_paragraph(style='List Number')
            p.add_run(text).font.size = Pt(11)

        else:
            p = doc.add_paragraph(line)
            if p.runs:
                p.runs[0].font.size = Pt(11)

    doc.add_paragraph()


# ── hardcoded sections ─────────────────────────────────────────────────────

def add_team_structure(doc):
    add_section_heading(doc, "10. Team Structure & Expertise")
    table = doc.add_table(rows=1, cols=4)
    table.style = 'Table Grid'

    headers = ["Role", "Count", "Monthly Rate ($)", "Total ($)"]
    hdr_cells = table.rows[0].cells
    for i, h in enumerate(headers):
        hdr_cells[i].text = h
        run = hdr_cells[i].paragraphs[0].runs[0]
        run.bold = True
        run.font.size = Pt(10)

    rows = [
        ("Technical Architect",  "1", "—", "—"),
        ("Backend Developer",    "2", "—", "—"),
        ("Frontend Developer",   "1", "—", "—"),
        ("Mobile/SDK Developer", "1", "—", "—"),
        ("QA Engineer",          "1", "—", "—"),
        ("DevOps Engineer",      "1", "—", "—"),
        ("Project Manager",      "1", "—", "—"),
    ]
    for role, count, rate, total in rows:
        row_cells = table.add_row().cells
        row_cells[0].text = role
        row_cells[1].text = count
        row_cells[2].text = rate
        row_cells[3].text = total
        for cell in row_cells:
            cell.paragraphs[0].runs[0].font.size = Pt(10)

    doc.add_paragraph()


def add_payment_terms(doc):
    add_section_heading(doc, "13. Payment Terms")
    terms = [
        "40% – Project Kickoff",
        "20% – Prototype Delivery",
        "20% – UAT & Testing",
        "20% – Final Deployment",
    ]
    for term in terms:
        p = doc.add_paragraph(style='List Bullet')
        p.add_run(term).font.size = Pt(11)
    doc.add_paragraph()


# ── main builder ───────────────────────────────────────────────────────────

SECTION_ORDER = [
    ("introduction", "1. Introduction"),
    #  uncomment below when testing is done
     ("project_vision_objectives", "2. Project Vision & Objectives"),
     ("current_challenges",        "3. Current Challenges"),
     ("proposed_mvp_solution",     "4. Proposed MVP Solution"),
     ("system_workflow",           "5. System Workflow"),
     ("offline_architecture",      "6. Offline Architecture Considerations"),
     ("future_expansion",          "7. Future Expansion Opportunities"),
     ("technology_stack",          "8. Technology Stack"),
     ("estimated_timeline",        "9. Estimated Delivery Timeline"),
     ("commercial_estimate",       "11. Commercial Estimate"),
     ("deliverables",              "12. Deliverables"),
     ("assumptions_exclusions",    "14. Assumptions & Exclusions"),
     ("conclusion",                "15. Conclusion"),
]


def load_proposal_json(path: str = None) -> dict:
    if path is None:
        path = os.path.join(BASE_DIR, "output", "proposal.json")
    if not os.path.exists(path):
        raise FileNotFoundError(f"proposal.json not found at: {path}")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def build_doc(
    json_path: str = None,
    output_path: str = None
) -> str:
    if json_path is None:
        json_path = os.path.join(BASE_DIR, "output", "proposal.json")
    if output_path is None:
        output_path = os.path.join(BASE_DIR, "output", "final_proposal.docx")

    proposal = load_proposal_json(json_path)
    doc = Document()

    style = doc.styles['Normal']
    style.font.name = 'Arial'
    style.font.size = Pt(11)

    add_cover_page(doc, title="Project Proposal")
    add_toc(doc)

    print(f"\nBuilding document\n{'-' * 40}", flush=True)

    for i, (key, label) in enumerate(SECTION_ORDER, start=1):

        if label == "11. Commercial Estimate":
            add_team_structure(doc)
            print(f"[hardcoded] Added: 10. Team Structure & Expertise", flush=True)

        content = proposal.get(key, "")
        add_section_heading(doc, label)

        if content:
            parse_and_add_content(doc, content)
        else:
            doc.add_paragraph("[Content not available]")
            doc.add_paragraph()

        print(f"[{i}/{len(SECTION_ORDER)}] Added: {label}", flush=True)

        if label == "12. Deliverables":
            add_payment_terms(doc)
            print(f"[hardcoded] Added: 13. Payment Terms", flush=True)

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    doc.save(output_path)

    print(f"\n{'-' * 40}", flush=True)
    print(f"Document saved to: {output_path}", flush=True)
    return output_path


if __name__ == "__main__":
    build_doc()