"""Genera los CV en HTML (es y en). Edita CV y ejecuta: python cv/build.py
Después se imprimen a PDF (A4) con Chrome en public/Andy_Clemente_CV_ES.pdf y public/Andy_Clemente_CV.pdf."""
from pathlib import Path

HERE = Path(__file__).parent

# Pensado para lectores ATS: una columna, títulos de sección estándar, sin tablas, iconos ni texto en
# mayúsculas por CSS. Arial se incrusta como TrueType; las fuentes variables salen como Type 3.
CSS = """
@page{size:A4;margin:14mm 16mm}
*{box-sizing:border-box;margin:0;padding:0}
body{font:400 9.6pt/1.4 Arial,Helvetica,"Liberation Sans",sans-serif;color:#262626;-webkit-print-color-adjust:exact}
a{color:#0a0a0a;text-decoration:none}b,h1,h2,h3{color:#0a0a0a;font-weight:700}
header{border-bottom:1.5pt solid #0a0a0a;padding-bottom:7pt}
h1{font-size:23pt;line-height:1.1}
.role{font-size:12pt;font-weight:700;color:#0a0a0a;margin:2pt 0 5pt}
.contact{font-size:9.2pt;line-height:1.5;color:#404040}
h2{font-size:11.5pt;border-bottom:.6pt solid #b5b5b5;padding-bottom:2pt;margin:11pt 0 5pt;break-after:avoid}
h3{font-size:10pt;line-height:1.35}
.job{margin-bottom:7pt;break-inside:avoid}
.org{color:#404040;margin-bottom:1pt}
.li{padding-left:10pt;text-indent:-7pt;margin-top:1.5pt}
.row{margin-top:2pt}
"""

CV = {
    "es": {
        "role": "Desarrollador full stack y de IA",
        "city": "Remoto",
        "summary": "Ingeniero informático (CUJAE, índice 4.51/5) con Certificado en Inteligencia Artificial. Construyo sistemas de IA y RAG, productos SaaS full stack y apps con Flutter, y los llevo hasta producción: más de 10 soluciones en vivo y más de 40 repositorios públicos. Creador de Kursaly y cofundador de Ritmografía.",
        "h": ["Experiencia profesional", "Proyectos", "Educación", "Certificaciones", "Premios y reconocimientos", "Idiomas", "Habilidades técnicas", "Resumen profesional"],
        "jobs": [
            ("Desarrollador Full Stack y Estratega Digital", "Oct 2026 - Actualidad", "Estudio digital (remoto)", [
                "Desarrollo plataformas SaaS como Kursaly y Extinguía con Next.js, TypeScript, Supabase y PostgreSQL.",
                "Con Kursaly, una institución vende, enseña y certifica desde un solo lugar; una sola academia reúne más de 700 estudiantes.",
                "Para SISEM, en una alianza empresarial, desarrollé el sitio, la tienda y Seguringo, su app para practicar normas de seguridad.",
                "Gestiono despliegues con Docker en infraestructura propia y la presencia digital de más de diez negocios."]),
            ("Cofundador y desarrollador", "Oct 2026 - Actualidad", "Ritmografía", [
                "Cofundé una app gratuita para aprender mecanografía al ritmo de la música, en Microsoft Store y Linux.",
                "Trabajo en el producto de punta a punta: curso de más de 40 niveles y app de escritorio en Flutter, sin conexión, en español e inglés."]),
            ("Cofundador y desarrollador", "Ago 2025 - Ago 2026", "Devisi, La Habana, Cuba", [
                "Creamos productos digitales: SaaS, sitios de negocio y apps móviles para clientes reales, de la arquitectura al despliegue."]),
            ("Desarrollador WordPress", "Abr 2026 - Jun 2026", "By ONTOP (remoto)", [
                "Desarrollo y mantenimiento de sitios WordPress responsivos y rápidos, y contenido para redes sociales."]),
            ("Programador Técnico", "Feb 2025 - Jun 2026", "Empresa de Tecnologías de la Información (ETI) de BioCubaFarma, La Habana (presencial)", [
                "Lideré Assists, plataforma unificada de asistentes virtuales con Generación Aumentada por Recuperación (RAG) y modelos de lenguaje (LLM) en local.",
                "La validé con 221 pruebas automatizadas y la integré en SCIMAS, sistema en uso de la empresa.",
                "FastAPI con JWT por roles, ingesta de PDF/DOCX con chunking y embeddings, búsqueda en ChromaDB, LLMs y Whisper.",
                "La presenté como delegado en SIGESTIC 2025."]),
            ("Asistente Técnico en Docencia (ATD)", "Mar 2025 - Mar 2026", "Universidad Tecnológica de La Habana (CUJAE), Cuba (presencial)", [
                "Impartí Introducción a la Programación (C) y Programación Orientada a Objetos (Java) a grupos de más de 30 estudiantes.",
                "Califiqué las pruebas de los estudiantes.",
                "Herramientas: Trello, Google Workspace, n8n, Claude Code, Codex, CapCut y Remotion."]),
            ("Programador Mobile", "Nov 2024 - Jun 2025", "Medialytic, La Habana, Cuba (híbrido)", [
                "Flutter con Dart, Provider y APIs REST; desarrollé “El Chismoso”, app de reportes con GPS y carga de fotos."]),
        ],
        "projects": [
            ("Kursaly", "SaaS · kursaly.com", "Academias en línea para instituciones: cobros con Mercado Pago, video protegido, certificados verificables por QR y datos aislados por academia."),
            ("Assists", "Tesis · RAG", "Plataforma de asistentes virtuales que responde sobre documentos propios con búsqueda y modelo de lenguaje en local."),
            ("SISEM", "sisem.com.mx", "Sitio de servicios y cursos, tienda bilingüe con panel de administración y Seguringo, app de seguridad industrial."),
            ("Sitios para negocios en Texas", "Web bilingüe", "premiumdetailwork.com, enasbeautysalon.com y kingprofessionalwelding.com: servicios, portafolio y contacto."),
            ("Ritmografía", "Flutter escritorio", "Mecanografía al ritmo de la música; publicada en Microsoft Store y Linux."),
            ("IA Para Todos", "Node.js · Socket.io", "Plataforma multijugador para enseñar IA en la CUJAE: seis juegos con LLM y 30 estudiantes por sala."),
        ],
        "degree": ("Ingeniería Informática", "Feb 2023 - Jul 2026", "Universidad Tecnológica de La Habana José Antonio Echeverría (CUJAE), La Habana, Cuba"),
        "edu": ["Índice 4.51 / 5", "Defensa de tesis 5 / 5", "Certificado en Inteligencia Artificial (177 créditos, 2052 h)", "Premio al Mérito Científico Estudiantil", "Graduado Integral de Facultad", "Vanguardia de Comunicación"],
        "certs": ["Claude Code 101 · Claude Academy, Anthropic (2026)", "EF SET English Certificate · B1 (2026)", "Ética en la era de la IA generativa · LinkedIn Learning (2026)", "SEO para IA y Google · BIG school (2026)", "Google: IA Práctica para Marketing · Santander Open Academy (2026)", "Inglés de negocios: reuniones en línea · LinkedIn Learning (2026)", "Trabajar mejor con IA · Fundamentos para docentes · Canva (2026)"],
        "awards": ["ICPC Caribe · 3 participaciones (2023–2025) · mejor puesto 37", "Hackatones: UNESCO · CNCEC · AVANCODE", "Global Game Jam 2025 · “The Last Bubble”", "Publicación en RENIA · Prototipo de Invernadero Inteligente"],
        "lang": "Español (nativo), Inglés B1 (EF SET 49/100)",
        "skills": [("IA y backend", "Python, FastAPI, RAG, LLMs, Whisper, ChromaDB, scikit-learn, Pandas, NumPy, NestJS, Node.js, Express, API REST"), ("Web", "JavaScript, TypeScript, Next.js, React, Vue, Tailwind CSS, WordPress, SEO"), ("Móvil y escritorio", "Flutter, Dart, Provider, Riverpod"), ("Datos", "PostgreSQL, Supabase, SQLite, MySQL, Firebase"), ("Herramientas", "Git, GitHub, Docker, Vercel, FFmpeg, LaTeX, Canva, Adobe")],
    },
    "en": {
        "role": "Full Stack and AI Developer",
        "city": "Remote",
        "summary": "Software engineer (CUJAE, GPA 4.51/5) with a Certificate in Artificial Intelligence. I build AI and RAG systems, full stack SaaS products and Flutter apps, and I take them all the way to production: more than 10 solutions live and 40+ public repositories. Creator of Kursaly and co-founder of Ritmografía.",
        "h": ["Work Experience", "Projects", "Education", "Certifications", "Awards", "Languages", "Technical Skills", "Professional Summary"],
        "jobs": [
            ("Full Stack Developer & Digital Strategist", "Oct 2026 - Present", "Digital studio (remote)", [
                "Build SaaS platforms such as Kursaly and Extinguía with Next.js, TypeScript, Supabase and PostgreSQL.",
                "With Kursaly, institutions sell, teach and certify in one place; a single academy has 700+ students.",
                "Through a business partnership with SISEM, built its website, store and Seguringo, an app to practice safety standards.",
                "Manage Docker deployments on our own infrastructure and the digital presence of more than ten businesses."]),
            ("Co-founder & Developer", "Oct 2026 - Present", "Ritmografía", [
                "Co-founded a free app to learn touch typing to the beat of music, on the Microsoft Store and Linux.",
                "Work on the product end to end: a 40+ level course and an offline Flutter desktop app in Spanish and English."]),
            ("Co-founder & Developer", "Aug 2025 - Aug 2026", "Devisi, Havana, Cuba", [
                "Built digital products: SaaS, business websites and mobile apps for real clients, from architecture to deployment."]),
            ("WordPress Developer", "Apr 2026 - Jun 2026", "By ONTOP (remote)", [
                "Built and maintained fast, responsive WordPress sites and produced social media content."]),
            ("Programmer Technician", "Feb 2025 - Jun 2026", "Information Technology Company (ETI) of BioCubaFarma, Havana, Cuba (on-site)", [
                "Led Assists, a unified virtual assistant platform using Retrieval-Augmented Generation (RAG) and locally run large language models (LLMs).",
                "Validated it with 221 automated tests and integrated it into SCIMAS, a system in use at the company.",
                "FastAPI with role-based JWT, PDF/DOCX ingestion with chunking and embeddings, ChromaDB search, LLMs and Whisper.",
                "Presented it as a delegate at SIGESTIC 2025."]),
            ("Technical Teaching Assistant (ATD)", "Mar 2025 - Mar 2026", "Technological University of Havana (CUJAE), Cuba (on-site)", [
                "Taught Introduction to Programming (C) and Object-Oriented Programming (Java) to groups of 30+ students.",
                "Graded student exams.",
                "Tools: Trello, Google Workspace, n8n, Claude Code, Codex, CapCut and Remotion."]),
            ("Mobile Programmer", "Nov 2024 - Jun 2025", "Medialytic, Havana, Cuba (hybrid)", [
                "Flutter with Dart, Provider and REST APIs; built “El Chismoso”, a reporting app with GPS and photo upload."]),
        ],
        "projects": [
            ("Kursaly", "SaaS · kursaly.com", "Online academies for institutions: Mercado Pago payments, protected video, QR-verifiable certificates and data isolated per academy."),
            ("Assists", "Thesis · RAG", "Virtual assistant platform that answers questions about your own documents, with search and language model running locally."),
            ("SISEM", "sisem.com.mx", "Services and courses website, bilingual store with an admin panel, and Seguringo, an industrial safety app."),
            ("Websites for Texas businesses", "Bilingual web", "premiumdetailwork.com, enasbeautysalon.com and kingprofessionalwelding.com: services, portfolio and contact."),
            ("Ritmografía", "Flutter desktop", "Typing to the beat of music; published on the Microsoft Store and Linux."),
            ("IA Para Todos", "Node.js · Socket.io", "Multiplayer platform to teach AI at CUJAE: six LLM-powered games, 30 students per room."),
        ],
        "degree": ("B.Sc. in Software Engineering", "Feb 2023 - Jul 2026", "Technological University of Havana José Antonio Echeverría (CUJAE), Havana, Cuba"),
        "edu": ["GPA 4.51 / 5", "Thesis defense 5 / 5", "Certificate in Artificial Intelligence (177 credits, 2,052 h)", "Student Scientific Merit Award", "Outstanding All-Around Graduate", "Excellence in Communication"],
        "certs": ["Claude Code 101 · Claude Academy, Anthropic (2026)", "EF SET English Certificate · B1 (2026)", "Ethics in the Age of Generative AI · LinkedIn Learning (2026)", "SEO for AI and Google · BIG school (2026)", "Google: Practical AI for Marketing · Santander Open Academy (2026)", "Business English: Online Meetings · LinkedIn Learning (2026)", "Working Better with AI · Teaching Fundamentals · Canva (2026)"],
        "awards": ["ICPC Caribbean · 3 qualifying rounds (2023–2025) · best rank 37", "Hackathons: UNESCO · CNCEC · AVANCODE", "Global Game Jam 2025 · “The Last Bubble”", "RENIA publication · Smart Greenhouse Prototype"],
        "lang": "Spanish (native), English B1 (EF SET 49/100)",
        "skills": [("AI & backend", "Python, FastAPI, RAG, LLMs, Whisper, ChromaDB, scikit-learn, Pandas, NumPy, NestJS, Node.js, Express, REST APIs"), ("Web", "JavaScript, TypeScript, Next.js, React, Vue, Tailwind CSS, WordPress, SEO"), ("Mobile & desktop", "Flutter, Dart, Provider, Riverpod"), ("Data", "PostgreSQL, Supabase, SQLite, MySQL, Firebase"), ("Tools", "Git, GitHub, Docker, Vercel, FFmpeg, LaTeX, Canva, Adobe")],
    },
}


def ul(items):
    return "".join(f'<p class="li">• {i}</p>' for i in items)


def top(title, when, org):
    return f'<h3>{title}</h3><p class="org">{org} | {when}</p>'


for lang, c in CV.items():
    h = c["h"]
    html = f"""<!doctype html><html lang="{lang}"><meta charset="utf-8"><title>Andy Clemente Gago - CV</title><style>{CSS}</style>
<header><h1>Andy Clemente Gago</h1><p class="role">{c['role']}</p>
<p class="contact">{c['city']} | <a href="mailto:ing.andyclemente@gmail.com">ing.andyclemente@gmail.com</a> | +52 55 7915 7685 | <a href="https://andyclemente.com">andyclemente.com</a><br>
<a href="https://www.linkedin.com/in/andy-clemente-gago/">linkedin.com/in/andy-clemente-gago</a> | <a href="https://github.com/AndyCG03">github.com/AndyCG03</a></p></header>
<h2>{h[7]}</h2><p>{c['summary']}</p>
<h2>{h[6]}</h2>{''.join(f'<p class="row"><b>{k}:</b> {v}</p>' for k, v in c['skills'])}
<h2>{h[0]}</h2>{''.join(f'<div class="job">{top(t, w, o)}{ul(b)}</div>' for t, w, o, b in c['jobs'])}
<h2>{h[1]}</h2>{''.join(f'<p class="row"><b>{t}</b> ({s.replace(" · ", ", ")}): {d}</p>' for t, s, d in c['projects'])}
<h2>{h[2]}</h2>{top(*c['degree'])}{ul(c['edu'])}
<h2>{h[3]}</h2>{ul(i.replace(" · ", ", ") for i in c['certs'])}
<h2>{h[4]}</h2>{ul(i.replace(" · ", ", ") for i in c['awards'])}
<h2>{h[5]}</h2><p>{c['lang']}</p></html>"""
    (HERE / f"cv-{lang}.html").write_text(html, encoding="utf8")
