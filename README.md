# Yasin Woticha Nure

Personal website. It is plain HTML, CSS and JavaScript, so it runs on GitHub Pages with no server.

## How to update it

1. Change the words in `_source/content.py`.
2. Run `python _source/build.py`. It rewrites every page.
3. Commit and push. The live site updates within a few minutes.

Do not edit the `.html` files directly: the next build overwrites them.

| To change | Where in `_source/content.py` |
|---|---|
| Name, email, Telegram, tagline | `SITE` |
| Your photo | copy it to `assets/img/`, then set `SITE["portrait"]` to its file name |
| Projects | `PROJECTS` |
| Engineering Lab | `LAB`, page text in `_source/lab/`, code in `assets/js/lab/` |
| Awards and examinations | `RECOGNITION` |
| Certificates | `CERTIFICATES` |
| Experience | `EXPERIENCE` |
| Story page | `STORY` |
| Home page story scenes | `SCENES` |
| Timeline | `TIMELINE` |

A square photo works best for the portrait. To replace a picture, save yours over the file in `assets/img/`
and build again.

## Contact form

The form prepares a message in the visitor's own email app or Telegram. The site stores nothing.

## Pictures

Pictures in `assets/img/models/` are photos of Yasin's own models. Pictures in `assets/img/work/` are
screenshots of this site's Lab pages and of the learning site, plus a widened copy of the aircraft photo.
The one stock picture left is the abstract network background (`hero-*.webp`), by Alina Grubnyak on unsplash.com.

## The learning platform (`learn/`)

Free classes for Grades 7-12, at `/learn/`. Its settings are in `learn/js/config.js` and its lessons in
`learn/js/lessons-*.js`. After changing files, raise `VERSION` in `learn/sw.js`.
