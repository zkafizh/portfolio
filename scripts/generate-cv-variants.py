"""Generate three professional CV variants (ATS / Modern / Public) as PDF + DOCX.

Source of truth: content/resume.ts (mirrored here; verified by extraction).
Outputs (local deliverables only, gitignored):
  local-deliverables/CV/Muhammad-Azka-Hafizh-CV-{ATS,Modern,Public}.{pdf,docx}

Run from the repository root:  python scripts/generate-cv-variants.py
"""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "local-deliverables" / "CV"

NAME = "Muhammad Azka Hafizh"
TARGET = "Informatics Undergraduate | Software Development & AI Automation"
LOCATION = "Bekasi, West Java, Indonesia"
EMAIL = "hafizhziyad@gmail.com"
LINKS = [
    ("GitHub", "https://github.com/zkafizh"),
    ("LinkedIn", "https://www.linkedin.com/in/zkafizh/"),
    ("Portfolio", "https://zkafizh-portfolio.vercel.app/"),
]
SUMMARY = (
    "Informatics undergraduate at President University (S.Kom. candidate, GPA 3.63/4.00) "
    "with hands-on experience building web and mobile applications, AI-assisted developer "
    "tools, and creative technology projects. Active Jababeka Scholarship holder seeking a "
    "software development internship."
)
EDUCATION = [
    ("President University", "Bekasi, West Java", "Sep 2025 – Present",
     "Informatics — Candidate for Sarjana Komputer (S.Kom.) · GPA 3.63/4.00. "
     "Active Jababeka Scholarship (Aug 2025 – Present). TOEFL Prediction Test — Score: 583. "
     "Coursework in software development, data structures, algorithms, and web technologies."),
    ("MAS Darunnajah", "South Jakarta, Indonesia", "Jun 2021 – Jun 2024", "High School Diploma."),
]
SKILLS = [
    ("Languages", "TypeScript, JavaScript, Java, Kotlin, PHP, Luau, Python, SQL"),
    ("Web & systems", "Next.js, React, Tailwind CSS, Node.js, Express, MySQL, SQLite"),
    ("Creative & game", "Remotion, FFmpeg, Roblox Studio, Rojo, Blender, UPBGE"),
    ("Version control & AI tooling", "Git & GitHub, OMP, DSH, MCP"),
]
PROJECTS = [
    ("Cinematic Code Lyrics", "Solo project · Public MIT release",
     "Turns a song and source file into a lyric video with lyrics typed as code. Built the Remotion pipeline end to end — Shiki highlighting and measured caret positioning drive the typing. Public MIT release v1.0.0; 19 automated tests pass.",
     "Remotion, React, TypeScript, Shiki, FFmpeg", "https://zkafizh-portfolio.vercel.app/projects/cinematic-code-lyrics"),
    ("PPM Printing Service System", "Team project (2) · Academic",
     "Co-developed a local printing-service web app: customers upload files, order, and track jobs; admins manage services, payments, and the print queue. PHP/MySQL modules with CSRF and role checks; 47 functional + 19 guardrail checks passed.",
     "PHP, MySQL, PDO, Vanilla JS, XAMPP", "https://zkafizh-portfolio.vercel.app/projects/ppm-printing-service"),
    ("Campus Canteen", "Team project (3) · Academic",
     "Co-developed a native Android canteen app covering browsing, cart, checkout, and order history with on-device SQLite data. Added per-user carts, transactional checkout, and a PBKDF2 password migration; unit and emulator tests pass.",
     "Java, Android, SQLite, Material Components", "https://zkafizh-portfolio.vercel.app/projects/campus-canteen"),
    ("Motion Graphics Agent Skill", "Solo project · Open source",
     "Created a reusable motion-graphics system for producing full-canvas vertical videos with AI agents. Defined the timeline contract and Remotion components, with automated QA checks (coverage, loudness, black-frame) and a rendered demo.",
     "Remotion, TypeScript, Python, FFmpeg", "https://zkafizh-portfolio.vercel.app/projects/motion-graphics-agent-skill"),
]
EXPERIENCE = [
    ("Entrepreneurship Member — Zahirul Ma'ala", "2025 – 2026",
     "Contributed to entrepreneurship programs as a cabinet member."),
    ("Sponsorship Division — Muharram Fest 2026", "2026",
     "Supported sponsorship outreach for the Muharram Fest 2026 event."),
    ("PIC of Fundraising — Insightful Journey", "Mar 2026",
     "Led fundraising for the Insightful Journey event."),
    ("Teacher (Devotion) — Darul Ma'rifah Islamic Boarding School", "Jul 2024 – May 2025",
     "Taught Islamic and general subjects during a year of service."),
]
CREDENTIALS = [
    ("Introduction to Large Language Models", "IBM SkillsBuild", "Oct 2026"),
    ("Lab: Troubleshoot Your Code Using IBM Bob", "IBM SkillsBuild", "Oct 2026"),
    ("BNSP Cyber Security Analyst Preparation", "SUHU Training and Consulting", "2026–2027"),
    ("Belajar Dasar Data Science", "Dicoding", "2026"),
]

NAVY = colors.HexColor("#16202e")
ACCENT = colors.HexColor("#b44a1e")
MUTED = colors.HexColor("#4b5563")
RULE = colors.HexColor("#cbd5e1")


def base_styles(size=10.0, leading=12.6):
    return {
        "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=23, leading=25, textColor=NAVY),
        "target": ParagraphStyle("target", fontName="Helvetica-Bold", fontSize=11.5, leading=14, textColor=ACCENT),
        "meta": ParagraphStyle("meta", fontName="Helvetica", fontSize=9.0, leading=11.5, textColor=MUTED),
        "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=11.5, leading=13, textColor=NAVY, spaceBefore=4, spaceAfter=1),
        "body": ParagraphStyle("body", fontName="Helvetica", fontSize=size, leading=leading, textColor=colors.HexColor("#111827")),
        "small": ParagraphStyle("small", fontName="Helvetica", fontSize=9.2, leading=11.8, textColor=MUTED),
    }


def heading(text, st, modern=False):
    label = f'<font color="#b44a1e">●</font> {text.upper()}' if modern else text.upper()
    return [Spacer(1, 0.5), Paragraph(label, st["h"]), HRFlowable(width="100%", thickness=0.7 if not modern else 1.1, color=ACCENT if modern else RULE, spaceAfter=3)]


def contact_line(st):
    line = f"{LOCATION} · <link href='mailto:{EMAIL}' color='#16202e'>{EMAIL}</link>"
    for label, url in LINKS:
        line += f" · <link href='{url}' color='#16202e'>{label}</link>"
    return Paragraph(line, st["meta"])


def project_block(title, meta, desc, stack, url, st):
    return [
        Paragraph(f"<b>{title}</b> — {meta}", st["body"]),
        Paragraph(desc, st["small"]),
        Paragraph(f"{stack} · <link href='{url}' color='#16202e'>View project</link>", st["small"]),
        Spacer(1, 0.5),
    ]


def build_pdf(path: Path, modern=False, public=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    st = base_styles(size=10.0, leading=12.6)
    doc = SimpleDocTemplate(
        str(path), pagesize=A4,
        leftMargin=14 * mm, rightMargin=14 * mm, topMargin=9 * mm, bottomMargin=9 * mm,
        title=f"Muhammad Azka Hafizh — CV ({'Modern' if modern else 'Public' if public else 'ATS'})",
        author="Muhammad Azka Hafizh",
    )
    story = []
    if modern:
        # Editorial header band: name left, target/contact right.
        header = Table(
            [[Paragraph(NAME, st["name"]), Paragraph(f"{TARGET}<br/>{LOCATION}<br/>{EMAIL}", st["meta"])]],
            colWidths=[310, 205],
        )
        header.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0)]))
        story.append(header)
        story.append(Paragraph(" · ".join(f"<link href='{u}' color='#b44a1e'>{l}</link>" for l, u in LINKS), st["meta"]))
        story.append(HRFlowable(width="100%", thickness=1.4, color=ACCENT, spaceBefore=6, spaceAfter=4))
        story.append(Paragraph(f"<b>Profile</b> — {SUMMARY}", st["body"]))
    else:
        story.append(Paragraph(NAME, st["name"]))
        story.append(Paragraph(TARGET, st["target"]))
        story.append(contact_line(st))
        story.append(Spacer(1, 4))
        label = "Professional Summary" if not public else "Profile"
        story += heading(label, st)
        story.append(Paragraph(SUMMARY, st["body"]))

    story += heading("Education", st, modern)
    for inst, loc, period, detail in EDUCATION:
        story.append(Paragraph(f"<b>{inst}</b> — {loc} &nbsp;|&nbsp; {period}", st["body"]))
        story.append(Paragraph(detail, st["small"]))

    story += heading("Technical Skills", st, modern)
    rows = [[Paragraph(f"<b>{label}</b>", st["body"]), Paragraph(items, st["body"])] for label, items in SKILLS]
    table = Table(rows, colWidths=[95, 420])
    table.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 2)]))
    story.append(table)

    story += heading("Selected Projects", st, modern)
    for title, meta, desc, stack, url in PROJECTS:
        story += project_block(title, meta, desc, stack, url, st)

    story += heading("Experience and Organizations", st, modern)
    for role, period, detail in EXPERIENCE:
        story.append(Paragraph(f"<b>{role}</b> &nbsp;|&nbsp; {period}", st["body"]))
        story.append(Paragraph(detail, st["small"]))

    story += heading("Selected Credentials", st, modern)
    for title, issuer, when in CREDENTIALS:
        story.append(Paragraph(f"<b>{title}</b> — {issuer} · {when}", st["body"], bulletText="•"))

    if public:
        story.append(Spacer(1, 2))
        story.append(Paragraph("Full portfolio: zkafizh-portfolio.vercel.app", st["small"]))

    doc.build(story)
    return path


def build_docx(path: Path):
    from docx import Document
    from docx.shared import Pt

    doc = Document()
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    doc.add_heading(NAME, level=0)
    doc.add_paragraph(TARGET)
    contact = f"{LOCATION} · {EMAIL}"
    for label, url in LINKS:
        contact += f" · {label}: {url}"
    doc.add_paragraph(contact)
    doc.add_paragraph(SUMMARY)
    doc.add_heading("Education", level=1)
    for inst, loc, period, detail in EDUCATION:
        doc.add_paragraph(f"{inst} — {loc} | {period}: {detail}")
    doc.add_heading("Technical Skills", level=1)
    for label, items in SKILLS:
        doc.add_paragraph(f"{label}: {items}")
    doc.add_heading("Selected Projects", level=1)
    for title, meta, desc, stack, url in PROJECTS:
        doc.add_paragraph(f"{title} ({meta}) — {desc} Stack: {stack}. {url}")
    doc.add_heading("Experience and Organizations", level=1)
    for role, period, detail in EXPERIENCE:
        doc.add_paragraph(f"{role} | {period}: {detail}")
    doc.add_heading("Selected Credentials", level=1)
    for title, issuer, when in CREDENTIALS:
        doc.add_paragraph(f"{title} — {issuer} ({when})")
    path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(path)
    return path


if __name__ == "__main__":
    variants = [
        ("ATS", dict(modern=False, public=False)),
        ("Modern", dict(modern=True, public=False)),
        ("Public", dict(modern=False, public=True)),
    ]
    for suffix, kwargs in variants:
        pdf = build_pdf(OUT / f"Muhammad-Azka-Hafizh-CV-{suffix}.pdf", **kwargs)
        docx = build_docx(OUT / f"Muhammad-Azka-Hafizh-CV-{suffix}.docx")
        print(f"{suffix} PDF {pdf.stat().st_size} bytes | DOCX {docx.stat().st_size} bytes")
