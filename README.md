# Vanishing locus of the Ceresa cycle

A static website (GitHub Pages) recording non-hyperelliptic curves whose Ceresa cycle is torsion:
in the Chow group, in the Griffiths group, or conditionally on a conjecture.

## Files

```
index.html        home page: records (number of examples, highest genus) and the full catalogue
challenges.html   curves suspected to have torsion Ceresa cycle, without a complete proof yet
challenge.html    the page of one of these curves (challenge.html?id=<id>)
useful-curves.html   curves C used in the top-down criterion, with the curves D of the catalogue that they cover
useful-curve.html    the page of one of these curves (useful-curve.html?id=<id>)
example.html      the page of one example (example.html?id=<id>)
non-hyperelliptic.html   how to test that a curve is not hyperelliptic
criteria.html     the Laga–Shnidman and Qiu–Zhang criteria, quotients, and the top-down criterion
implementation.html   the mathematics and code for applying criterion (A)
code/CharacterOfV.m, code/Wedge3.m   Magma code shown on that page
code/ceresa_check.py   Python code shown on that page (plain Python 3)
questions.html, submit.html, about.html, conventions.html, references.html
data/examples.js  all examples and references: the only file to edit when adding an example
data/challenges.js   the curves of the Challenges page
data/useful-curves.js   the curves of the Useful curves page
data/knowls.js    definitions shown in the gray boxes
assets/site.js    toolbar and site title (set your repo name here)
assets/catalogue.js   records and table
assets/challenges.js   labels and cells shared by the two pages of the challenges
assets/useful-curves.js   the same for the two pages of the useful curves
assets/relgraph.js   the views of the catalogue beside the table: three diagrams of the quotients and memberships
assets/knowls.js  the definition boxes
assets/style.css  all the styling; the colours of the light and dark modes and the roundness are set at the top
assets/theme.js   light or dark mode: that of the computer, or the one chosen with the button of the toolbar
.github/ISSUE_TEMPLATE/   forms for submissions, corrections, questions
```

The site works when you double-click `index.html`; no server is needed.
KaTeX (maths and the text font) is included in `assets/katex/`, so the site needs no internet connection.

## Publish on GitHub Pages

1. Create a public repository, e.g. `ceresa-vanishing`.
2. In `assets/site.js`, set `REPO: "your-username/ceresa-vanishing"`. The contact email (`EMAIL`) is set there too.
3. Upload these files, keeping the folders (including `.github/` and `.nojekyll`).
4. Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save.

## Adding an example

Open `data/examples.js` and copy an existing entry. The top of that file explains every field. In short:

```js
{
  "id": "my-curve",            // used in the page address; do not change later
  "type": "curve",
  "name": "My curve",
  "equation": "y^3 = x^4 + 1",
  "genus": 3,
  "gap": [48, 33],             // GAP id of the automorphism group
  "signature": [2, 3, 12],
  "group": "C_9",              // symbol in TeX; leave out to show the GAP id
  "status": "chow",            // "chow", "griffiths" or "conditional" (then add "conjecture")
  "criterion": "Qiu–Zhang",
  "jacobian": { "decomposition": "J_C \\sim E_0 \\times E_1^2", "text": "What the factors are." },   // when known
  "nonhyp": { "proved": true, "how": "Smooth plane quartic." },
  "proof": "How it is proved.",
  "methods": ["Method one", "Method two"],
  "credit": "Who did it", "year": "2026",
  "references": ["QZ24"]
}
```

The records on the home page (number of examples, highest genus, counts by kind and by genus) are recounted
from this file every time the page loads.

A family known only in the Griffiths group (`"griffiths"` or `"conditional"`) has a section "Chow vanishing locus" on its page.
Write in `chowLocus` what is known about the members that are torsion in the Chow group; a statement deciding every member goes in
`locus`. The members of the catalogue with status `"chow"` are listed automatically, from their `parent` and `relations`.

## Adding a challenge

A curve whose Ceresa cycle is suspected to be torsion, but without a complete proof, goes in `data/challenges.js`.
The top of that file explains every field.

```js
{
  "id": "my-quartic",          // used in the page address; do not change later
  "genus": 3,
  "dimension": 0,
  "signature": [2, 2, 2, 2, 3],
  "equations": ["x^3z + 2y^3z + 3x^2y^2 + 3xyz^2 - z^4 = 0"],
  "group": "S_3",
  "suspected": "chow",         // the table it appears in: "chow" or "griffiths"
  "griffithsLocus": "s3-quartic"   // for "chow": id of the family or curve of data/examples.js, known for Griffiths, containing it
}
```

Its label is built automatically as `U.genus.dimension.letter`, e.g. `U.3.0.a` (U for unknown), in the order of the file.

## Adding a useful curve

A curve C whose automorphisms show, by the top-down criterion, that a curve D covered by C has torsion Ceresa cycle goes in
`data/useful-curves.js`. The top of that file explains every field. The curves D are given in `covers` by their `id` in
`data/examples.js`; the page shows their labels. In the entry of D, set `"criterion": "Top-down criterion"` and `"topDown": "<id of C>"`. The label of C is built automatically as `T.genus.dimension.letter`.

## Labels

The label is built automatically as `genus.dimension.letter`, for example `3.0.a`. The dimension is the
`dimension` field: the dimension of the family, and `0` for a single curve. The letters `a, b, c, ...`
distinguish the examples with the same genus and dimension, in the order of the data file, so add new
examples at the end to keep existing labels unchanged. The letter is always written, even when there is
only one such example. The rule is `assignLabels` in `assets/site.js`.
To give one example a different label, add `"label": "..."` to it.

## Toolbar and drop-down lists

The toolbar is `NAV` at the top of `assets/site.js`. Every line of a drop-down list opens its own page.

- New criterion: add a section to `criteria.html`.
- New page: copy an existing one, e.g. `questions.html`, and add it to `NAV`.

## Definitions

Underlined terms open a gray box with a definition. Definitions are in `data/knowls.js`.
In a page: `<a class="knowl" data-knowl="signature">signature</a>`. In the data: `{{signature|signature}}`.

## The catalogue page

From top to bottom: the filters, which choose the examples and apply to every view; the views (table, graph, nested
families, list); and the view itself, with the settings that concern only it (the columns, for the table). The diagrams
keep the examples that do not satisfy the filters, but faded. The filters are `SEARCH_FIELDS` in `assets/catalogue.js`;
those with `main: true` are always visible. An address can set them, and the view: `index.html?genus=4&view=nested`.

## Relations between examples

Beside the table, the catalogue shows the `parent` and `relations` fields of the data in three views:
a graph, families as boxes containing their members, and a list. They are laid out by the program
each time, so a new example needs only its `parent` or `relations`. To add or remove a view, edit `RELATION_VIEWS`
in `assets/relgraph.js`.

A family can also have `limits`: the curves, or families, that its closure in the moduli space adds without being members of it.

```js
"limits": [{ "id": "sg162-19-limit", "how": "Why, kept in the data file only." }]
```

Use `"limits": []` for a family that is closed, and leave the field out when the closure is not known. The pages of the family and
of the limit each get a line in "Quotients and families", and the diagrams an arrow with an open head, dashed in the nested families.

The arrow of a quotient points from the curve to its quotient. It always goes from the larger genus to the smaller one,
even if the data has it the other way round.

## Before going live

Entries marked `"seed": true` were compiled quickly from the literature. Check each against its source,
then delete the flag; the pink notice on its page disappears.

## Browser caching

Every page loads its scripts and stylesheets with a version number, e.g. `assets/site.js?v=202612060151`,
so that browsers never combine a new file with an old cached one. After changing anything in `assets/` or `data/`,
bump the number in all pages at once:

    V=$(date +%Y%m%d%H%M); sed -i -E "s#\?v=[0-9]+\"#?v=$V\"#g" *.html
