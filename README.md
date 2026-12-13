# Ioana Ciucă

Personal website and Arcadia poetry collection. The site uses static HTML, CSS and JavaScript. Open `index.html` directly for a local preview. Keep `assets/` and `poetry/` next to it.

## Editing the site

The introduction, questions, UniverseTBD, Arcadia and personal story are in `index.html`. The writing list, publications, research panels and selected CV are in `site.js`. Preserve the publication keys when reordering papers. Keep the CV panel and downloadable PDF in sync.

The poems live in `poetry/`. Each has its own HTML file and works without JavaScript. To add a poem, copy a poem page, edit its title, metadata, date, text and next link, then update the links in `poetry/index.html`, the previous poem, `site.js` and `sitemap.xml`. Use paragraph breaks between stanzas and line breaks within stanzas. The reading pages share `style.css` and the home page theme preference.

The personal story, essays and science posts still link to the original Ghost site. Preserve those web addresses and media during any future domain change. The poetry pages and their images are local.

## Publishing

GitHub Pages serves the root of the main branch at https://errai34.github.io/. No build step is needed. To move domains, update canonical URLs, social metadata, the sitemap and robots.txt.

Poetry, prose and photographs © Ioana Ciucă.
