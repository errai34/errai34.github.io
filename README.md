# Ioana Ciucă

Personal website and Arcadia archive of poems, essays and science writing.

## Editing the site

The introduction, questions, UniverseTBD, Arcadia and personal story are in `index.html`. The writing list, publications, research panels and selected CV are in `site.js`. Preserve the publication keys when reordering papers. Keep the CV panel and downloadable PDF in sync.

The Arcadia index in `poetry/index.html` lists all pieces in date order. The default view shows only entries with `data-kind="poem"`. The `#all-writing` link reveals the whole list. When adding a piece, update both that list and the filterable archive in `site.js`.

The poems live in `poetry/`. Each has its own HTML file and works without JavaScript. To add a poem, copy a poem page, edit its title, metadata, date, text and next link, then update the links in `poetry/index.html`, the previous poem, `site.js` and `sitemap.xml`. Use paragraph breaks between stanzas and line breaks within stanzas. The reading pages share `style.css` and the home page theme preference.

The `essay-*.html` files contain the essays, science posts, Theoria and the full personal story. The permalink at the top of each page preserves its original web address. The `legacy-*.html` files redirect old links to the poetry collection, CV and archive. Keep these paths in place.

## Publishing

GitHub Pages serves the root of the main branch at https://www.iciuca.com/. GitHub runs Jekyll to generate the permalinks. For a local preview, run `jekyll serve` in the repository root. To move domains, update canonical URLs, social metadata, the sitemap and robots.txt.

Poetry, prose and photographs © Ioana Ciucă.
