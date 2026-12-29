# -*- coding: utf-8 -*-
"""Writes the website's HTML pages from content.py. Needs only Python. Run:  python _source/build.py"""
import hashlib
import json
import sys
from html import escape as e
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import content as c  # noqa: E402

BASE = c.SITE["base"].rstrip("/")


def url(path):
    return BASE + path


def asset(path):
    """Asset address with a short fingerprint, so browsers fetch a file again after it changes."""
    file = ROOT / "assets" / path
    mark = hashlib.sha1(file.read_bytes()).hexdigest()[:8]
    return url("/assets/" + path) + "?v=" + mark


def img(path):
    return asset("img/" + path)


def portrait():
    return img(c.SITE["portrait"])


def absolute(path):
    return c.SITE["url"].rstrip("/") + url(path)


def chips(items):
    return '<ul class="chips">' + "".join("<li>%s</li>" % e(x) for x in items) + "</ul>"


def head(path, title, desc):
    name = c.SITE["name"]
    full = name + " \u2014 " + c.SITE["tagline"] if path == "/" else title + " \u2014 " + name
    out = [
        '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; img-src \'self\' data:; '
        "style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; "
        "base-uri 'self'; form-action 'self'; object-src 'none'\">",
        '<meta name="referrer" content="strict-origin-when-cross-origin">',
        "<title>%s</title>" % e(full),
        '<meta name="description" content="%s">' % e(desc),
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="%s">' % e(name),
        '<meta property="og:title" content="%s">' % e(full),
        '<meta property="og:description" content="%s">' % e(desc),
        '<meta name="theme-color" content="#072a30">',
        '<link rel="icon" href="%s" type="image/svg+xml">' % asset("favicon.svg"),
        '<link rel="apple-touch-icon" href="%s">' % img("touch-icon.png"),
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700'
        '&amp;family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap">',
        '<link rel="stylesheet" href="%s">' % asset("css/site.css"),
        '<script src="%s"></script>' % asset("js/theme.js"),
    ]
    if c.SITE["url"]:
        out += [
            '<link rel="canonical" href="%s">' % e(absolute(path)),
            '<meta property="og:url" content="%s">' % e(absolute(path)),
            '<meta property="og:image" content="%s">' % e(absolute("/assets/img/social-card.jpg")),
            '<meta name="twitter:card" content="summary_large_image">',
        ]
    if path == "/":
        person = {
            "@context": "https://schema.org", "@type": "Person", "name": name,
            "alternateName": c.SITE["short"], "description": c.SITE["description"],
            "address": {"@type": "PostalAddress", "addressRegion": "Oromia", "addressCountry": "ET"},
            "alumniOf": "Dodola Ifa Boru Special Boarding School",
            "knowsAbout": ["Software development", "Artificial intelligence", "Mathematics", "Education"],
        }
        if c.SITE["url"]:
            person["url"] = absolute("/")
        out.append('<script type="application/ld+json">%s</script>'
                   % json.dumps(person, ensure_ascii=False).replace("<", "\\u003c"))
    return "\n".join(out)


def header(path):
    items = []
    for title, target in c.NAV:
        here = path == target or (target != "/" and path.startswith(target))
        items.append('<li><a href="%s"%s>%s</a></li>'
                     % (url(target), ' aria-current="page"' if here else "", title))
    return """<header class="site-head">
  <div class="wrap head-row">
    <a class="brand" href="%s"><span class="monogram" aria-hidden="true">%s</span><span>%s</span></a>
    <div class="head-tools">
      <a class="resume-btn" href="%s">R\u00e9sum\u00e9</a>
      <button type="button" class="tool theme-btn" aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3.5 a8.5 8.5 0 0 1 0 17 Z" fill="currentColor"/></svg></button>
      <button type="button" class="tool menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
    </div>
    <nav id="nav" aria-label="Main"><ul>%s</ul></nav>
  </div>
  <div class="progress" aria-hidden="true"></div>
</header>""" % (url("/"), c.SITE["monogram"], e(c.SITE["name"]), url("/resume/"), "".join(items))


def contact_links():
    links = ['<a href="mailto:%s">%s</a>' % (e(c.SITE["email"]), e(c.SITE["email"]))]
    if c.SITE["telegram"]:
        links.append('<a href="https://t.me/%s">Telegram @%s</a>' % (e(c.SITE["telegram"]), e(c.SITE["telegram"])))
    if c.SITE["github"]:
        links.append('<a href="https://github.com/%s">GitHub</a>' % e(c.SITE["github"]))
    return links


def footer(path):
    invite = "" if path == "/contact/" else """<div class="wrap">
    <h2>Want to learn, teach or build together?</h2>
    <p><a class="button accent" href="%s">Get in touch</a></p>
  </div>""" % url("/contact/")
    links = contact_links() + ['<a href="%s">R\u00e9sum\u00e9</a>' % url("/resume/")]
    return """<footer class="site-foot">
  %s
  <div class="wrap foot-row">
    <p>%s &middot; %s</p>
    <ul>%s</ul>
  </div>
</footer>""" % (invite, e(c.SITE["name"]), e(c.SITE["location"]), "".join("<li>%s</li>" % x for x in links))


def write(path, title, body, desc=None, file=None, styles=(), scripts=()):
    html = """<!doctype html>
<html lang="en">
<head>
%s
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
%s
<main id="main">
%s
</main>
%s
<script src="%s" defer></script>
</body>
</html>
""" % (head(path, title, desc or c.SITE["description"])
       + "".join('\n<link rel="stylesheet" href="%s">' % asset(s) for s in styles),
       header(path), body, footer(path), asset("js/site.js"))
    for s in scripts:
        html = html.replace("</body>", '<script src="%s" defer></script>\n</body>' % asset(s))
    target = ROOT / (file or (path.strip("/") + "/index.html").lstrip("/"))
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html, encoding="utf-8", newline="\n")


# ---------- pieces ----------

def glance():
    tiles = "".join(
        '<li><a href="%s"><img src="%s" alt="" width="1600" height="1000">'
        '<span class="do-label"><strong>%s</strong><span>%s</span></span></a></li>'
        % (url(t[3]), img(t[2]), e(t[0]), e(t[1])) for t in c.GLANCE)
    return """<section class="glance" aria-labelledby="glance-name">
  <img class="glance-bg" src="%s" srcset="%s 960w, %s 1920w" sizes="(max-width: 700px) 220vw, 100vw" alt="" width="1920" height="1080">
  <div class="wrap glance-inner">
    <div class="me">
      <img class="me-photo" src="%s" alt="%s" width="400" height="400">
      <div>
        <h1 id="glance-name">%s</h1>
        <p class="role">%s</p>
        <p class="line">%s</p>
        <p class="actions">
          <a class="button accent" href="#projects">See my projects</a>
          <a class="button glass" href="%s">My story</a>
          <a class="button glass" href="%s">Contact</a>
        </p>
      </div>
    </div>
    <ul class="do">%s</ul>
  </div>
</section>""" % (img("hero-1920.webp"), img("hero-960.webp"), img("hero-1920.webp"), portrait(),
                 e(c.SITE["name"]), e(c.SITE["name"]), e(c.SITE["role"]), e(c.SITE["tagline"]),
                 url("/story/"), url("/contact/"), tiles)


def film():
    scenes = []
    for s in c.SCENES:
        kind = s["kind"]
        if kind == "portrait":
            media = ('<img class="backdrop zoom" src="%s" alt="" loading="lazy">'
                     '<img class="face" src="%s" alt="%s" width="400" height="400" loading="lazy">'
                     % (img("hero-1920.webp"), portrait(), e(s["alt"])))
        elif kind == "poster":
            media = ('<img class="backdrop" src="%s" alt="" loading="lazy">'
                     '<img class="picture" src="%s" alt="%s" width="576" height="432" loading="lazy">'
                     % (img(s["back"]), img(s["image"]), e(s["alt"])))
        else:
            media = ('<img class="picture zoom" src="%s" alt="%s" width="1600" height="900" loading="lazy">'
                     % (img(s["image"]), e(s["alt"])))
        if kind == "signal":
            media += '<span class="rings" aria-hidden="true"><i></i><i></i><i></i></span>'
        css = "photo scene-poster" if kind == "poster" else kind
        scenes.append('<div class="scene scene-%s">%s<div class="caption"><h2>%s</h2><p>%s</p></div></div>'
                      % (css, media, e(s["title"]), e(s["text"])))
    dots = "".join('<li><button type="button" aria-label="Scene %d"></button></li>' % (i + 1)
                   for i in range(len(c.SCENES)))
    return """<section class="film" aria-label="My story in scenes">
  <div class="stage">
    %s
    <div class="film-ui"><ol class="dots">%s</ol><p class="count" aria-hidden="true"></p></div>
    <a class="skip-story" href="#path">Skip the story &darr;</a>
  </div>
</section>""" % ("\n    ".join(scenes), dots)


def path_section():
    rows = "".join(
        '<li><p class="cause">%s</p><span class="wire" aria-hidden="true"><i></i></span>'
        '<a class="result" href="%s"><img src="%s" alt="" width="96" height="64" loading="lazy"><span>%s</span></a></li>'
        % (e(p[0]), url(p[3]), img(p[2]), e(p[1])) for p in c.PATH)
    return """<section class="signal-path" id="path" aria-labelledby="path-title">
  <div class="wrap">
    <p class="kicker">How my projects start</p>
    <h2 id="path-title">From a problem to something that works</h2>
    <div class="path">
      <figure class="source"><img src="%s" alt="A blue model helicopter I built" width="600" height="800" loading="lazy"><span class="ping" aria-hidden="true"></span><figcaption>It starts with a question</figcaption></figure>
      <ol class="branches">%s</ol>
    </div>
  </div>
</section>""" % (img("models/helicopter.webp"), rows)


def experience():
    tabs, panels = [], []
    for i, x in enumerate(c.EXPERIENCE, 1):
        tabs.append('<button type="button" role="tab" id="tab-%d" aria-controls="panel-%d">%s</button>'
                    % (i, i, e(x["tab"])))
        place = e(x["place"])
        if x.get("url"):
            place = '<a href="%s">%s</a>' % (url(x["url"]), place)
        points = "".join("<li>%s</li>" % e(p) for p in x["points"])
        panels.append('<div class="panel" role="tabpanel" id="panel-%d" aria-labelledby="tab-%d"><h3>%s</h3>'
                      '<p class="place">%s</p><p class="period">%s</p><ul>%s</ul></div>'
                      % (i, i, e(x["role"]), place, e(x["period"]), points))
    return ('<div class="tabs"><div class="tab-list" role="tablist" aria-label="Experience">%s</div>'
            '<div class="panels">%s</div></div>') % ("".join(tabs), "".join(panels))


def project_url(p):
    return "/projects/%s/" % p["slug"]


def cases(filters=False):
    out = []
    if filters:
        buttons = [("all", "All"), ("software", "Software"), ("engineering", "Engineering"),
                   ("simulation", "Simulation"), ("community", "Community")]
        out.append('<div class="filters" role="group" aria-label="Filter projects">%s</div>' % "".join(
            '<button type="button" data-filter="%s" aria-pressed="%s">%s</button>'
            % (k, "true" if k == "all" else "false", v) for k, v in buttons))
    out.append('<div class="cases">')
    for p in c.PROJECTS:
        if not (filters or p.get("featured")):
            continue
        how = "".join("<li>%s</li>" % e(h) for h in p["how"])
        out.append(
            '<article class="case" data-group="%s"><a class="cover" href="%s" tabindex="-1" aria-hidden="true">'
            '<img src="%s" alt="" width="1600" height="1000" loading="lazy"></a><div class="case-text">'
            '<p class="badge">%s</p><h3><a href="%s">%s</a></h3><p>%s</p><ul class="how">%s</ul>%s'
            '<p class="case-links"><a class="button" href="%s">Read more<span class="sr">: %s</span></a></p></div></article>'
            % (p["group"], url(project_url(p)), img(p["cover"]), e(p["category"]), url(project_url(p)),
               e(p["title"]), e(p["why"]), how, chips(p["tags"]), url(project_url(p)), e(p["title"])))
    out.append("</div>")
    return "\n".join(out)


def awards(items):
    out = []
    for mark, title, detail, year in items:
        out.append('<li><span class="mark">%s</span><h3>%s</h3><p>%s</p>%s</li>'
                   % (e(mark), e(title), e(detail), '<p class="year">%s</p>' % e(year) if year else ""))
    return '<ul class="awards">%s</ul>' % "".join(out)


def journey():
    out = []
    for when, title, text, ahead in c.TIMELINE:
        out.append('<li%s><div class="stop"><p class="when">%s</p><h3>%s</h3><p>%s</p></div></li>'
                   % (' class="ahead"' if ahead else "", e(when), e(title), e(text)))
    return '<ol class="journey">%s</ol>' % "".join(out)


def section(number, anchor, title, inner):
    return ('<section class="wrap block" id="%s" aria-labelledby="%s-title"><div class="sec-head"><span>%s</span>'
            '<h2 id="%s-title">%s</h2></div>%s</section>') % (anchor, anchor, number, anchor, e(title), inner)


def banner(kicker, heading, lede, picture):
    return """<header class="page-head art-head"><div class="wrap art-grid"><div>
<p class="kicker">%s</p><h1>%s</h1><p class="lede">%s</p></div>
<figure><img src="%s" alt="" width="1600" height="900"></figure></div></header>""" % (
        e(kicker), e(heading), e(lede), img(picture))


# ---------- pages ----------

def home():
    quick = "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (e(k), e(v)) for k, v in c.QUICK)
    skills = [s for _, items in c.SKILLS for s in items]
    about = ('<div class="about"><div><p class="statement">%s</p>%s</div><dl class="quick">%s</dl></div>'
             % (e(c.ABOUT), chips(skills), quick))
    projects = cases() + '<p class="center"><a class="button ghost" href="%s">All projects</a></p>' % url("/projects/")
    questions = "".join(
        '<li><p class="q">%s</p><p class="q-link"><a href="%s">%s <span aria-hidden="true">&rarr;</span></a></p></li>'
        % (e(q), url(target), e(context)) for q, context, target in c.QUESTIONS)
    thinking = ('<section class="block thinking" aria-labelledby="thinking-title"><div class="wrap">'
                '<div class="sec-head"><span>05</span><h2 id="thinking-title">Questions I\'m working on</h2></div>'
                '<ol class="questions">%s</ol></div></section>') % questions
    body = "\n".join([
        glance(),
        section("01", "about", "Who I am", about),
        film(),
        path_section(),
        section("02", "experience", "Where I have served and led", experience()),
        section("03", "projects", "Projects", projects),
        section("04", "awards", "Recognition", awards(c.RECOGNITION[0][1])),
        thinking,
        section("06", "journey", "The journey so far", journey()),
    ])
    write("/", "Home", body)


def story():
    chapters = []
    for title, picture, alt, paragraphs in c.STORY:
        text = "".join("<p>%s</p>" % e(p) for p in paragraphs)
        chapters.append('<section class="wrap split chapter"><h2>%s</h2><div class="prose">%s</div></section>'
                        % (e(title), text))
        if isinstance(picture, list):
            shots = "".join('<figure><a href="%s"><img class="keep-%s" src="%s" alt="%s" loading="lazy"></a>'
                            '<figcaption>%s</figcaption></figure>'
                            % (img(f), "top" if keep == "top" else "middle", img(f), e(a), e(cap))
                            for f, a, cap, keep in picture)
            chapters.append('<div class="wrap story-shots">%s</div>' % shots)
        elif picture:
            chapters.append('<figure class="wrap story-art"><img src="%s" alt="%s" width="1600" height="900" '
                            'loading="lazy"></figure>' % (img(picture), e(alt)))
    tiles = "".join("<div><dt>%s</dt><dd>%s</dd></div>" % (e(k), e(v)) for k, v in c.BEYOND)
    body = """<header class="page-head photo-head tone-navy tall focus-mid">
  <img class="head-photo" src="%s" alt="" width="1920" height="1080">
  <div class="wrap"><p class="kicker">My story</p><h1>Learning, building, and bringing others along.</h1></div>
</header>
<div class="story">%s</div>
<section class="wrap block" aria-labelledby="timeline-title"><h2 id="timeline-title">Timeline</h2>%s</section>
<section class="wrap block" aria-labelledby="beyond-title"><p class="kicker">Beyond the code</p>
<h2 id="beyond-title">Not only a programmer</h2><dl class="tiles">%s</dl></section>""" % (
        img("hero-1920.webp"), "\n".join(chapters), journey(), tiles)
    write("/story/", "My story", body)


def projects():
    body = banner("Projects", "Things I have built", "Software, simulations, machines and a learning network.",
                  "work/maglev.jpg")
    body += '<section class="wrap block">%s</section>' % cases(filters=True)
    write("/projects/", "Projects", body, "Projects by %s: software, simulations, prototypes and community work."
          % c.SITE["name"])
    for i, p in enumerate(c.PROJECTS):
        following = c.PROJECTS[(i + 1) % len(c.PROJECTS)]
        facts = ""
        if p.get("facts"):
            facts = '<dl class="wrap facts">%s</dl>' % "".join(
                "<div><dt>%s</dt><dd>%s</dd></div>" % (e(k), e(v)) for k, v in p["facts"])
        body = """<article>
  <header class="case-head"><div class="wrap">
    <p class="kicker"><a href="%s">Projects</a> / %s</p><h1>%s</h1><p class="lede">%s</p>%s
  </div></header>
  <figure class="wrap case-cover"><img src="%s" alt="%s" width="1600" height="1000"></figure>
  %s
  <div class="prose body">%s</div>
  <nav class="next" aria-label="Next project"><a class="wrap" href="%s"><span class="kicker">Next project</span><span class="next-title">%s <span aria-hidden="true">&rarr;</span></span></a></nav>
</article>""" % (url("/projects/"), e(p["category"]), e(p["title"]), e(p["summary"]), chips(p["tags"]),
                 img(p["cover"]), e(p["cover_alt"]), facts, p["body"], url(project_url(following)),
                 e(following["title"]))
        write(project_url(p), p["title"], body, p["summary"])


def experience_page():
    mosaic_tones = ["forest", "navy", "clay", "moss", "teal", "indigo"]
    roles = "".join(
        '<li class="tone-%s"><p class="tag">%s</p><h3>%s</h3><p>%s</p></li>'
        % (mosaic_tones[i % len(mosaic_tones)], e(x["role"]), e(x["place"]), e(x["period"]))
        for i, x in enumerate(c.EXPERIENCE))
    body = banner("Experience", "Experience and leadership", "Opening doors for other students.", "work/esi-home.jpg")
    body += '<section class="wrap block">%s</section>' % experience()
    body += '<section class="wrap block"><h2>All roles</h2><ul class="mosaic wide">%s</ul></section>' % roles
    write("/experience/", "Experience", body)


def awards_page():
    body = banner("Awards", "Recognition", "Awards, examinations and certificates.", "work/aircraft-wide.jpg")
    for group, items in c.RECOGNITION:
        body += '<section class="wrap block tight"><h2>%s</h2>%s</section>' % (e(group), awards(items))
    rows = "".join('<li><span class="when">Certificate</span><div><h3>%s</h3><p>%s</p></div></li>'
                   % (e(t), e(who)) for t, who in c.CERTIFICATES)
    body += ('<section class="wrap block"><h2>Certificates and training</h2><ul class="entries">%s</ul></section>'
             % rows)
    write("/awards/", "Awards", body)


def resume():
    def block(title, inner):
        return "<section><h2>%s</h2>%s</section>" % (e(title), inner)

    def bullets(items):
        return "<ul>%s</ul>" % "".join("<li>%s</li>" % x for x in items)

    contact = [c.SITE["email"]]
    if c.SITE["telegram"]:
        contact.append("Telegram @" + c.SITE["telegram"])
    if c.SITE["url"]:
        contact.append(c.SITE["url"].split("//")[-1] + BASE)
    experience_html = "".join(
        "<h3>%s</h3><p>%s &middot; %s</p>%s" % (e(x["role"]), e(x["place"]), e(x["period"]),
                                                bullets(e(p) for p in x["points"]))
        for x in c.EXPERIENCE)
    body = """<article class="wrap resume">
<header class="resume-head"><div><h1>%s</h1><p>%s</p><p>%s</p></div>
<p class="no-print"><button type="button" class="button" data-print>Print or save as PDF</button></p></header>""" % (
        e(c.SITE["name"]), e(c.SITE["location"]), " &middot; ".join(e(x) for x in contact))
    body += block("Profile", "<p>%s</p>" % e(c.ABOUT))
    body += block("Education", (
        "<h3>Self-directed computer science and software study</h3><p>2025 to present. Python, object-oriented "
        "programming, data structures and algorithms, prompt engineering and web technologies.</p>"
        "<h3>Dodola Ifa Boru Special Boarding School</h3><p>High school diploma, 2021 to 2025. Four-year average 95.48%, "
        "top two in class. Ethiopian school leaving examination: 565.72 out of 600.</p>"))
    body += block("Experience and leadership", experience_html)
    body += block("Projects", bullets("<strong>%s.</strong> %s" % (e(p["title"]), e(p["summary"]))
                                      for p in c.PROJECTS if p["group"] != "community"))
    body += block("Awards", bullets("<strong>%s.</strong> %s" % (e(t), e(d))
                                    for _, t, d, _ in c.RECOGNITION[0][1]))
    body += block("Certificates", bullets("<strong>%s.</strong> %s" % (e(t), e(w)) for t, w in c.CERTIFICATES))
    body += block("Skills", bullets("<strong>%s:</strong> %s" % (e(g), e(", ".join(items)))
                                    for g, items in c.SKILLS))
    body += block("Languages", bullets("<strong>%s:</strong> %s" % (e(n), e(level)) for n, level in c.LANGUAGES))
    body += "</article>"
    write("/resume/", "R\u00e9sum\u00e9", body,
          "R\u00e9sum\u00e9 of %s: education, experience, projects, awards and skills." % c.SITE["name"])


def contact():
    welcome = "".join("<li>%s</li>" % e(x) for x in c.WELCOME)
    links = "".join(contact_links())
    topics = "".join("<option>%s</option>" % e(x) for x in c.WELCOME)
    body = banner("Contact", "Let's talk", "Teaching, software or mentorship: I would like to hear from you.",
                  "work/esi-home.jpg")
    telegram = c.SITE["telegram"]
    send = ('<button type="button" class="button accent" data-telegram="%s" disabled>Send on Telegram</button>'
            % e(telegram)) if telegram else ""
    t = c.TUTORING
    groups = "".join('<a class="button glass" href="%s">%s</a>' % (e(link), e(label)) for label, link in t["groups"])
    address = absolute(t["page"]).split("://")[-1]
    tutoring = """<div class="invite tone-teal wide" id="tutoring"><h2>%s</h2><p>%s</p>
    <p class="actions"><a class="button accent" href="%s">Open the tutoring website</a>%s</p>
    <p class="profiles"><span>Website: <a href="%s">%s</a></span><span>Email: <a href="mailto:%s">%s</a></span></p></div>""" % (
        e(t["title"]), e(t["text"]), url(t["page"]), groups, url(t["page"]), e(address),
        e(c.SITE["email"]), e(c.SITE["email"]))
    body += """<section class="wrap block contact-grid">
  %s
  <div class="invite tone-forest"><h2>I'd welcome</h2><ul class="plain">%s</ul><p class="profiles">%s</p></div>
  <div class="form-card">
    <form class="contact" data-email="%s" novalidate>
      <label for="c-name">Your name</label>
      <input id="c-name" name="name" type="text" autocomplete="name" maxlength="80" required>
      <label for="c-topic">About</label>
      <select id="c-topic" name="topic">%s</select>
      <label for="c-message">Message</label>
      <textarea id="c-message" name="message" rows="6" maxlength="1200" required></textarea>
      <div class="hp" aria-hidden="true"><label>Leave this empty <input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
      <p class="actions">
        <button type="submit" class="button" disabled>Open in email</button>
        %s
        <button type="button" class="button ghost" data-copy disabled>Copy message</button>
      </p>
      <p class="muted small">This opens %s with the message filled in. Nothing is sent until you press send there, and this website stores nothing.</p>
      <p class="status" role="status" aria-live="polite"></p>
    </form>
    <noscript><p>The form needs JavaScript. You can email me directly at %s.</p></noscript>
  </div>
</section>""" % (tutoring, welcome, links, e(c.SITE["email"]), topics, send,
                  "your email app or Telegram" if telegram else "your email app", e(c.SITE["email"]))
    write("/contact/", "Contact", body)


def lab():
    for name, path, title, category, lede, script in c.LAB:
        kicker = "Engineering Lab" if not category else '<a href="%s">Engineering Lab</a> / %s' % (url("/lab/"), e(category))
        inner = (HERE / "lab" / (name + ".html")).read_text(encoding="utf-8")
        body = ('<header class="case-head lab-head"><div class="wrap"><p class="kicker">%s</p><h1>%s</h1>'
                '<p class="lede">%s</p></div></header>\n<div class="wrap lab">\n%s</div>') % (kicker, e(title), e(lede), inner)
        write(path, title, body, lede, styles=["css/lab.css"],
              scripts=["js/lab/common.js", "js/lab/%s.js" % script, "js/lab/tours.js", "js/lab/tour.js"] if script else [])


def extras():
    body = ('<header class="page-head art-head"><div class="wrap"><p class="kicker">404</p>'
            '<h1>There is no page here.</h1><p class="lede">The address may have changed.</p></div></header>'
            '<p class="wrap actions block"><a class="button" href="%s">Home</a> '
            '<a class="button ghost" href="%s">Projects</a></p>') % (url("/"), url("/projects/"))
    write("/404.html", "Page not found", body, file="404.html")
    robots = "User-agent: *\nAllow: /\n"
    sitemap = ROOT / "sitemap.xml"
    if c.SITE["url"]:
        pages = [t for _, t in c.NAV] + ["/resume/", "/learn/"] + [x[1] for x in c.LAB[1:]] + [project_url(p) for p in c.PROJECTS]
        sitemap.write_text('<?xml version="1.0" encoding="UTF-8"?>\n'
                           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                           + "".join("  <url><loc>%s</loc></url>\n" % e(absolute(p)) for p in pages)
                           + "</urlset>\n", encoding="utf-8", newline="\n")
        robots += "Sitemap: %s\n" % absolute("/sitemap.xml")
    elif sitemap.exists():
        sitemap.unlink()
    (ROOT / "robots.txt").write_text(robots, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    home()
    story()
    projects()
    lab()
    experience_page()
    awards_page()
    resume()
    contact()
    extras()
    print("Built", len(list(ROOT.rglob("*.html"))), "pages in", ROOT)
