"""Generate the one-page ATS-friendly CV PDF + editable DOCX from typed content.

Reads content/resume.ts values mirrored here (kept in sync manually and
verified by text extraction). Writes:
  - public/cv/Muhammad-Azka-Hafizh-CV.pdf  (only when published; see gate)
  - local-deliverables/Muhammad-Azka-Hafizh-CV.docx (if present, gitignored)
Run from the repository root:  python scripts/generate-cv.py
"""
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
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
PUBLIC_PDF = ROOT / "public" / "cv" / "Muhammad-Azka-Hafizh-CV.pdf"

NAME = "Muhammad Azka Hafizh"
TITLE = "Computing Undergraduate · Software Builder"
LOCATION = "Bekasi, West Java, Indonesia"
EMAIL = "hafizhziyad@gmail.com"
LINKS = [
    ("GitHub", "https://github.com/zkafizh"),
    ("LinkedIn", "https://www.linkedin.com/in/zkafizh/"),
    ("Portfolio", "https://zkafizh-portfolio.vercel.app/"),
]
SUMMARY = (
    "Computing undergraduate at President University building software "
    "across web, mobile, AI-assisted workflows, game development, and "
    "creative technology. Projects emphasize readable systems, verified "
    "evidence, and honest limits."
)
EDUCATION = [
    ("President University", "Bekasi, West Java", "Sep 2025 – Present",
     "Sarjana Komputer (S.Kom.) — Informatics. Coursework in software development, data structures, algorithms, and web technologies."),
    ("MAS Darunnajah", "Karawang, West Java", "Jun 2021 – Jun 2024",
     "High School Diploma."),
]
SKILLS = [
    ("Languages", "TypeScript, JavaScript, Java, Kotlin, PHP, Luau, Python, SQL"),
    ("Web & systems", "Next.js, React, Tailwind CSS, Node.js, Express, MySQL, SQLite"),
    ("Creative & game", "Remotion, FFmpeg, Roblox Studio, Rojo, Blender, UPBGE"),
    ("Tooling", "Git, Vercel, XAMPP, MCP, OMP / DSH"),
]
PROJECTS = [
    ("Survive the Random Chaos", "In progress · Solo build",
     "Two-wave Roblox survival prototype with server-authoritative progression, three disasters, and Studio-tested multiplayer loops.",
     "Luau, Roblox Studio, Rojo, Blender", "/projects/survive-the-random-chaos"),
    ("Cinematic Code Lyrics", "Released (public) · Solo build",
     "Config-driven Remotion pipeline turning a song and source file into a lyric video; Shiki tokenization and measured caret positioning. Public MIT release v1.0.0 (19/19 tests).",
     "Remotion, React, TypeScript, Shiki, FFmpeg", "/projects/cinematic-code-lyrics"),
    ("Motion Graphics Agent Skill", "Active · Solo build",
     "Full-canvas motion graphics system for AI agents with timeline contract, Remotion components, and automated QA gates.",
     "Remotion, TypeScript, Python, FFmpeg", "/projects/motion-graphics-agent-skill"),
    ("PPM Printing Service System", "Academic project · Team of 2",
     "Locally installable PHP/MySQL printing service: customer ordering, uploads, payments, admin queue. 47 functional + 19 guardrail checks passed.",
     "PHP, MySQL, PDO, Vanilla JS, XAMPP", "/projects/ppm-printing-service"),
    ("Campus Canteen", "Academic project · Team of 3",
     "Native Android canteen app with persistent cart, transactional checkout, SQLite, and PBKDF2 password migration.",
     "Java, Android, SQLite, Material Components", "/projects/campus-canteen"),
]
EXPERIENCE = [
    ("Entrepreneurship Member — Zahirul Ma'ala", "2025 – 2026",
     "Cabinet role in the Entrepreneurship division at President University."),
    ("Sponsorship Division — Muharram Fest 2026", "2026",
     "Sponsorship work for the Muharram Fest 2026 event organized by Zahirul Ma'ala."),
    ("PIC of Fundraising — Insightful Journey", "Mar 2026",
     "Fundraising lead for the Insightful Journey event at Institut Pertanian Bogor, Cikarang."),
    ("Teacher (Devotion) — Darul Ma'rifah Islamic Boarding School", "Jul 2024 – May 2025",
     "Taught Islamic lessons and general education subjects during a year of service, Sawangan, Depok City."),
]
CREDENTIALS = [
    ("Introduction to Large Language Models", "IBM SkillsBuild", "Oct 2026"),
    ("Lab: Troubleshoot Your Code Using IBM Bob", "IBM SkillsBuild", "Oct 2026"),
    ("E-Learning Preparation for BNSP Certified Cyber Security Analyst", "SUHU Training and Consulting", "Oct 2026 – Oct 2027"),
    ("Belajar Dasar Data Science", "Dicoding Indonesia", "May 2026"),
    ("Web Recon 101: How to Map the Attack Surface", "Linuxhackingid (webinar attendance)", "Nov 2026"),
    ("Global Entrepreneurship & Innovation Bootcamp", "Thunderbird School of Global Management, ASU", "Dec 2025"),
]

NAVY = colors.HexColor("#1a2332")
ACCENT = colors.HexColor("#b44a1e")
MUTED = colors.HexColor("#4b5563")
RULE = colors.HexColor("#cbd5e1")


def styles():
    return {
        "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=22, textColor=NAVY),
        "title": ParagraphStyle("title", fontName="Helvetica", fontSize=10.5, leading=13, textColor=ACCENT),
        "meta": ParagraphStyle("meta", fontName="Helvetica", fontSize=9, leading=12, textColor=MUTED),
        "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=NAVY, spaceBefore=7, spaceAfter=3),
        "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9, leading=11.8, textColor=colors.HexColor("#111827"), alignment=TA_LEFT),
        "small": ParagraphStyle("small", fontName="Helvetica", fontSize=8.8, leading=12, textColor=MUTED),
        "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=9, leading=11.8, textColor=colors.HexColor("#111827"), leftIndent=10, bulletIndent=2, spaceAfter=2),
    }


def heading(text, st):
    return [Spacer(1, 2), Paragraph(text.upper(), st["h"]), HRFlowable(width="100%", thickness=0.7, color=RULE, spaceAfter=4)]


def build_pdf(path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    st = styles()
    doc = SimpleDocTemplate(str(path), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=10 * mm, bottomMargin=10 * mm,
                            title="Muhammad Azka Hafizh — CV", author="Muhammad Azka Hafizh")
    story = []
    story.append(Paragraph(NAME, st["name"]))
    story.append(Paragraph(TITLE, st["title"]))
    contact = f"{LOCATION} · <link href='mailto:{EMAIL}' color='#1a2332'>{EMAIL}</link>"
    for label, url in LINKS:
        contact += f" · <link href='{url}' color='#1a2332'>{label}</link>"
    story.append(Paragraph(contact, st["meta"]))
    story.append(Spacer(1, 4))
    story.append(Paragraph(SUMMARY, st["body"]))

    story += heading("Education", st)
    for inst, loc, period, detail in EDUCATION:
        story.append(Paragraph(f"<b>{inst}</b> — {loc} &nbsp;|&nbsp; {period}", st["body"]))
        story.append(Paragraph(detail, st["small"]))

    story += heading("Technical skills", st)
    rows = [[Paragraph(f"<b>{label}</b>", st["body"]), Paragraph(items, st["body"])] for label, items in SKILLS]
    table = Table(rows, colWidths=[95, 400])
    table.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
    story.append(table)

    story += heading("Selected projects", st)
    for title, meta, desc, stack, slug in PROJECTS:
        story.append(Paragraph(f"<b>{title}</b> — {meta}", st["body"]))
        story.append(Paragraph(desc, st["small"]))
        story.append(Paragraph(f"{stack} · zkafizh-portfolio.vercel.app{slug}", st["small"]))
        story.append(Spacer(1, 1.5))

    story += heading("Experience and organizations", st)
    for role, period, detail in EXPERIENCE:
        story.append(Paragraph(f"<b>{role}</b> &nbsp;|&nbsp; {period}", st["body"]))
        story.append(Paragraph(detail, st["small"]))

    story += heading("Selected credentials", st)
    for title, issuer, when in CREDENTIALS:
        story.append(Paragraph(f"<b>{title}</b> — {issuer} · {when}", st["body"], bulletText="•"))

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
    doc.add_paragraph(TITLE)
    contact = f"{LOCATION} · {EMAIL}"
    for label, url in LINKS:
        contact += f" · {label}: {url}"
    doc.add_paragraph(contact)
    doc.add_paragraph(SUMMARY)
    doc.add_heading("Education", level=1)
    for inst, loc, period, detail in EDUCATION:
        doc.add_paragraph(f"{inst} — {loc} | {period}: {detail}")
    doc.add_heading("Technical skills", level=1)
    for label, items in SKILLS:
        doc.add_paragraph(f"{label}: {items}")
    doc.add_heading("Selected projects", level=1)
    for title, meta, desc, stack, slug in PROJECTS:
        doc.add_paragraph(f"{title} ({meta}) — {desc} Stack: {stack}. https://zkafizh-portfolio.vercel.app{slug}")
    doc.add_heading("Experience and organizations", level=1)
    for role, period, detail in EXPERIENCE:
        doc.add_paragraph(f"{role} | {period}: {detail}")
    doc.add_heading("Selected credentials", level=1)
    for title, issuer, when in CREDENTIALS:
        doc.add_paragraph(f"{title} — {issuer} ({when})")
    path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(path)
    return path


if __name__ == "__main__":
    pdf = build_pdf(PUBLIC_PDF)
    docx = build_docx(ROOT / "local-deliverables" / "Muhammad-Azka-Hafizh-CV.docx")
    print(f"PDF {pdf} {pdf.stat().st_size} bytes")
    print(f"DOCX {docx} {docx.stat().st_size} bytes")
