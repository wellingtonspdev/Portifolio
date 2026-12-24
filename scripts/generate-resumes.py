#!/usr/bin/env python3
"""Generate the two portfolio PDFs (requires ReportLab and Liberation Sans)."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
FONT_ROOTS = (
    Path("/usr/share/fonts/truetype/liberation"),
    Path("/usr/share/fonts/truetype/liberation2"),
)
font_root = next((p for p in FONT_ROOTS if (p / "LiberationSans-Regular.ttf").exists()), None)
if font_root is None and Path("C:/Windows/Fonts/arial.ttf").exists():
    font_root = Path("C:/Windows/Fonts")
if font_root is None:
    raise SystemExit("Install Liberation Sans or adjust FONT_ROOTS in this script.")
for name, suffix in (("ResumeSans", "Regular"), ("ResumeSansBold", "Bold")):
    pdfmetrics.registerFont(TTFont(name, font_root / (("arial.ttf" if suffix == "Regular" else "arialbd.ttf") if font_root.name == "Fonts" else f"LiberationSans-{suffix}.ttf")))
pdfmetrics.registerFontFamily("ResumeSans", normal="ResumeSans", bold="ResumeSansBold")

NAME = "Wellington Siqueira Porto"
INK = colors.HexColor("#182335")
SUBTLE = colors.HexColor("#334155")
ACCENT = colors.HexColor("#174d73")
CONTACTS = (
    ("wellingtonsp.dev@gmail.com", "mailto:wellingtonsp.dev@gmail.com"),
    ("wellingtonsp.uk", "https://wellingtonsp.uk/"),
    ("linkedin.com/in/wellingtonsp-dev", "https://www.linkedin.com/in/wellingtonsp-dev"),
    ("github.com/wellingtonspdev", "https://github.com/wellingtonspdev"),
)
VICE = "https://github.com/wellingtonspdev/WSP_CUT/commit/74cc65be8bd7fd3424031d152b7c024167a905f0"
SMART = "https://github.com/Proj-Smart-Barber/api/commit/621266bd4d8fad1f2d5b6847cf2ba46fbecbf4e2"
FINANCE = "https://github.com/wellingtonspdev/WSP-Finance"

PT = (
    "pt-BR",
    "curriculo-wellington-siqueira-porto.pdf",
    "Desenvolvedor Backend | APIs, automação e IA aplicada",
    (
        ("Perfil profissional", (
            ("body", "Desenvolvo APIs com Python, Node.js e TypeScript, com foco em bancos relacionais, integrações e testes. Integro modelos de IA a produtos e valido entregas com testes, revisão de código e evidências reproduzíveis."),
        )),
        ("Competências técnicas", (
            ("pair", "Backend e dados", "Python, FastAPI, Django, Node.js, TypeScript, Express, REST, PostgreSQL, Prisma, MySQL/MariaDB."),
            ("pair", "IA e qualidade", "Integração de modelos via OpenRouter, testes de regressão, Git/GitHub, Docker e revisão de código."),
        )),
        ("Experiência", (
            ("entry", "Desenvolvedor de Software (estágio) | Fatec Itaquera"),
            ("meta", "Set/2026 a dez/2026 | Carteirinha Digital"),
            ("body", "Contribuí na idealização, desenvolvimento e QA do módulo de funcionários e melhorias do sistema (NestJS, TypeScript, Prisma, PostgreSQL)."),
            ("entry", "Desenvolvimento Backend (estágio) | Fatec Itaquera"),
            ("meta", "Abr/2026 a jun/2026 | Estágio voluntário institucional, 60 horas"),
            ("body", "Colaborei na modernização do sistema legado de reserva de laboratórios (PHP, CodeIgniter 3 e MySQL/MariaDB). Mapeei fluxos, documentei melhorias, apoiei a validação das regras de reserva e a preparação da versão pública."),
            ("entry", "Abastecedor de Linha de Produção | Dini Têxtil"),
            ("meta", "Jun/2024 a ago/2024"),
        )),
        ("Projetos selecionados", (
            ("project", "VICE CUT AI | Automação e IA aplicada", VICE, "Adaptei um pipeline baseado no PeakCut. Implementei roteamento de modelos via OpenRouter por tarefa, para análise de transcrições e seleção de trechos, com testes."),
            ("project", "Smart Barber | API de agendamentos", SMART, "Ajustei as consultas para excluir reservas canceladas das listagens e dos resumos padrão e atualizei os testes de regressão da API."),
            ("project", "WSP Finance | Node.js, TypeScript e PostgreSQL", FINANCE, "Projeto autoral em evolução; trabalhei na integração com Telegram e investiguei uma falha de atualização de painel do banco de dados à interface."),
        )),
        ("Formação e pesquisa", (
            ("entry", "Tecnologia em Desenvolvimento de Software Multiplataforma | Fatec Itaquera"),
            ("meta", "Em fase de conclusão | Previsão: jun/2027"),
            ("project", "Publicação CPS (2026)", "https://publicacoescgesg.cps.sp.gov.br/sict/article/view/768", "Coautor do estudo de caracterização de amostras de solo."),
            ("body", "Iniciação científica com bolsa CNPq: modelagem relacional de dados experimentais e implementação de Greedy Best-First Search para estudo de textura de solo."),
        )),
        ("Certificações selecionadas", (
            ("body", "Centro Paula Souza: Desenvolvedor Front-End. Cisco Networking Academy: Segurança de Endpoint, Defesa de Redes e Linux Unhatched."),
        )),
    ),
)

EN = (
    "en",
    "resume-wellington-siqueira-porto.pdf",
    "Backend Developer | APIs, Automation & Applied AI",
    (
        ("Professional profile", (
            ("body", "I build APIs with Python, Node.js, and TypeScript, focusing on relational databases, integrations, and testing. I integrate AI models into products and verify changes through tests, code review, and reproducible evidence."),
        )),
        ("Technical skills", (
            ("pair", "Backend & data", "Python, FastAPI, Django, Node.js, TypeScript, Express, REST, PostgreSQL, Prisma, MySQL/MariaDB."),
            ("pair", "AI & quality", "Model integration via OpenRouter, regression testing, Git/GitHub, Docker, and code review."),
        )),
        ("Experience", (
            ("entry", "Software Developer (Internship) | Fatec Itaquera"),
            ("meta", "Sep 2026 to Dec 2026 | Digital ID"),
            ("body", "Contributed to design, development and QA of the employee module and system improvements (NestJS, TypeScript, Prisma, PostgreSQL)."),
            ("entry", "Backend Developer (Internship) | Fatec Itaquera"),
            ("meta", "Apr 2026 to Jun 2026 | Institutional volunteer internship, 60 hours"),
            ("body", "Contributed to modernizing a legacy lab booking system (PHP, CodeIgniter 3, and MySQL/MariaDB). Mapped workflows, documented improvements, helped validate booking rules, and supported the preparation of the public release."),
            ("entry", "Production Line Supply Assistant | Dini Têxtil"),
            ("meta", "Jun 2024 to Aug 2024"),
        )),
        ("Selected projects", (
            ("project", "VICE CUT AI | Automation and applied AI", VICE, "Adapted a PeakCut-based pipeline and implemented task-specific model routing through OpenRouter for transcript analysis and clip selection, with tests."),
            ("project", "Smart Barber | Booking API", SMART, "Fixed canceled bookings appearing in default listings and summaries, and updated API regression tests."),
            ("project", "WSP Finance | Node.js, TypeScript, and PostgreSQL", FINANCE, "Independent project in development. Worked on Telegram integration and traced a dashboard refresh issue from the database through to the frontend."),
        )),
        ("Education and research", (
            ("entry", "Technology Degree in Multiplatform Software Development | Fatec Itaquera"),
            ("meta", "In progress | Expected Jun 2027"),
            ("project", "CPS publication (2026)", "https://publicacoescgesg.cps.sp.gov.br/sict/article/view/768", "Co-author of a study on soil sample characterization."),
            ("body", "CNPq-funded undergraduate research: modeled experimental data in a relational database and implemented Greedy Best-First Search to study soil texture."),
        )),
        ("Selected certifications", (
            ("body", "Centro Paula Souza: Front-End Developer credential. Cisco Networking Academy: Endpoint Security, Network Defense, and Linux Unhatched."),
        )),
    ),
)

def style(name, size, leading, weight="ResumeSans", color=INK, before=0, after=0):
    return ParagraphStyle(
        name, fontName=weight, fontSize=size, leading=leading, textColor=color,
        alignment=TA_LEFT, spaceBefore=before, spaceAfter=after,
    )

STYLES = {
    "name": style("Name", 24, 28, "ResumeSansBold", after=3),
    "subtitle": style("Subtitle", 13, 16, "ResumeSansBold", ACCENT, after=8),
    "contact": style("Contact", 9.3, 13, color=ACCENT, after=2),
    "section": style("Section", 11.5, 14, "ResumeSansBold", ACCENT, before=9, after=3),
    "body": style("Body", 10.1, 13, after=2.5),
    "entry": style("Entry", 10.4, 13, "ResumeSansBold", before=2, after=0.5),
    "meta": style("Meta", 9.4, 12, color=SUBTLE, after=2),
}

def link(label, url):
    return f'<link href="{escape(url)}" color="#174d73">{escape(label)}</link>'

def produce(locale, filename, title, sections):
    dest = ROOT / "public" / "docs" / filename
    doc = SimpleDocTemplate(
        str(dest), pagesize=A4, leftMargin=41, rightMargin=41,
        topMargin=37, bottomMargin=31, title=f"{NAME} | {title}", author=NAME,
        subject=("Currículo profissional" if locale == "pt-BR" else "Professional résumé"), lang=locale,
    )
    flow = [
        Paragraph(NAME, STYLES["name"]),
        Paragraph(escape(title), STYLES["subtitle"]),
        Paragraph(" · ".join(link(*value) for value in CONTACTS[:2]), STYLES["contact"]),
        Paragraph(" · ".join(link(*value) for value in CONTACTS[2:]), STYLES["contact"]),
        Spacer(1, 1),
    ]
    proof = "Código" if locale == "pt-BR" else "Code"
    for label, entries in sections:
        flow.append(Paragraph(escape(label), STYLES["section"]))
        for kind, *value in entries:
            if kind == "pair":
                flow.append(Paragraph(f"<b>{escape(value[0])}:</b> {escape(value[1])}", STYLES["body"]))
            elif kind == "project":
                flow.append(Paragraph(f"{escape(value[0])} · {link(("Artigo" if locale == "pt-BR" else "Article") if "publicacoescgesg" in value[1] else proof, value[1])}", STYLES["entry"]))
                flow.append(Paragraph(escape(value[2]), STYLES["body"]))
            else:
                flow.append(Paragraph(escape(value[0]), STYLES[kind]))
    doc.build(flow, canvasmaker=lambda *args, **kw: canvas.Canvas(*args, **{**kw, "invariant": 1}))

if __name__ == "__main__":
    produce(*PT)
    produce(*EN)
