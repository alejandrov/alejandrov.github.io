"""Generate static English pages and reciprocal language links from Spanish originals."""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://alejandrov.github.io/"
T = json.loads((ROOT / "scripts/english.json").read_text())
EN = ROOT / "en"

def translate(value):
    return T.get(value, value)

def translated_markup(source):
    # Keep the source markup, IDs, SVG, and structural data intact.
    def text_node(match):
        raw = match.group(1)
        decoded = html.unescape(raw)
        key = decoded.strip()
        if key not in T: return match.group(0)
        start = len(decoded) - len(decoded.lstrip())
        end = len(decoded) - len(decoded.rstrip())
        return ">" + decoded[:start] + html.escape(T[key], quote=False) + (decoded[-end:] if end else "") + "<"
    def attr(match):
        prefix, raw = match.groups()
        decoded = html.unescape(raw)
        return prefix + html.escape(translate(decoded), quote=True) + '"'
    source = re.sub(r'>([^<>]+)<', text_node, source)
    source = re.sub(r'((?:\b(?:alt|title|aria-label|placeholder|data-service|content|value))=")([^"]*)"', attr, source)
    return source.replace('<html lang="es">', '<html lang="en">')

def with_language(source, route, english):
    # Remove prior generated controls and alternate metadata before regeneration.
    source = re.sub(r'<!-- language-links -->.*?<!-- /language-links -->', '', source, flags=re.S)
    source = re.sub(r'<!-- language-switch -->.*?<!-- /language-switch -->', '', source, flags=re.S)
    en_url = BASE + "en/" + route
    es_url = BASE + route
    if english:
        source = source.replace(f'href="{es_url}">', f'href="{en_url}">', 1)
        source = source.replace(f'property="og:url" content="{es_url}"', f'property="og:url" content="{en_url}"')
    alternates = f'<!-- language-links --><link rel="alternate" hreflang="es" href="{es_url}"><link rel="alternate" hreflang="en" href="{en_url}"><link rel="alternate" hreflang="x-default" href="{es_url}"><!-- /language-links -->'
    source = source.replace('</head>', alternates + '</head>', 1)
    # Relative links work on both GitHub Pages and a local static server.
    if route:
        target = "../../../" + route if english else "../../en/" + route
        label = "Español" if english else "English"
        switch = f'<!-- language-switch --><a class="language-switch" href="{target}" hreflang="{("es" if english else "en")}" lang="{("es" if english else "en")}" aria-label="{label}">{("ES" if english else "EN")}</a><!-- /language-switch -->'
        source = source.replace('</header>', switch + '</header>', 1)
    else:
        target = "../" if english else "en/"
        label = "Español" if english else "English"
        switch = f'<!-- language-switch --><a class="language-switch" href="{target}" hreflang="{("es" if english else "en")}" lang="{("es" if english else "en")}" aria-label="{label}">{("ES" if english else "EN")}</a><!-- /language-switch -->'
        source = source.replace('<div class="nav-tools">', '<div class="nav-tools">' + switch, 1)
    return source

def translate_js(source):
    # Translate complete quoted strings (not selectors, variables, or code).
    # JSON quoting preserves apostrophes safely in generated JS.
    for key, value in sorted(T.items(), key=lambda pair: -len(pair[0])):
        source = source.replace("'" + key + "'", json.dumps(value, ensure_ascii=False))
    return source

def build():
    for file in [ROOT / "index.html", *sorted((ROOT / "proyectos").glob("*/index.html"))]:
        route = file.parent.relative_to(ROOT).as_posix()
        route = "" if route == "." else route + "/"
        original = file.read_text()
        original = re.sub(r'<!-- language-links -->.*?<!-- /language-links -->', '', original, flags=re.S)
        original = re.sub(r'<!-- language-switch -->.*?<!-- /language-switch -->', '', original, flags=re.S)
        localized = translated_markup(original)
        if route:
            localized = localized.replace('="../../assets/', '="../../../assets/').replace('href="../../styles.css"', 'href="../../../styles.css"')
        else:
            localized = localized.replace('="assets/', '="../assets/').replace('href="styles.css"', 'href="../styles.css"')
        file.write_text(with_language(original, route, False))
        target = EN / route / "index.html"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(with_language(localized, route, True))
    source = (ROOT / "script.js").read_text()
    start, end = source.index("["), source.index("\n];") + 2
    projects = json.loads(source[start:end])
    for project in projects:
        for key in ("description", "impact", "problem", "solution"):
            if key in project:
                value = project[key]
                if value.startswith("Enfoque: ") and value not in T:
                    project[key] = "Focus: " + translate(value[len("Enfoque: "):])
                else:
                    project[key] = translate(value)
        project["image"] = "../" + project["image"]
        project["tech"] = [translate(t) for t in project["tech"]]
    js = translate_js(source[end:])
    for old, new in {
        "MOSTRANDO ${": "SHOWING ${",
        "Vista de ${": "View of ${",
        ">El problema<": ">The problem<",
        ">La solución<": ">The solution<",
        ">Ver caso y enlace para compartir ↗<": ">View case and shareable link ↗<",
        ">Explorar el sitio<": ">Explore the site<",
        "Me interesa ${service.toLowerCase()}. Mi proyecto consiste en: ": "I'm interested in ${service.toLowerCase()}. My project is about: ",
    }.items():
        js = js.replace(old, new)
    (EN / "script.js").write_text(source[:start] + json.dumps(projects, ensure_ascii=False, indent=4) + js)
    js = translate_js((ROOT / "project-page.js").read_text())
    js = js.replace("Paso ${i+1} de 3: ${titles[i].textContent}. Simulación con datos ficticios.", "Step ${i+1} of 3: ${titles[i].textContent}. Simulation with fictional data.")
    js = js.replace("En pausa, paso ${index+1} de 3. Puedes continuar o elegir otro paso.", "Paused, step ${index+1} of 3. You can resume or choose another step.")
    (EN / "project-page.js").write_text(js)
    print(f"Generated English homepage and {len(projects)} project pages, with reciprocal language links.")

if __name__ == "__main__":
    build()
