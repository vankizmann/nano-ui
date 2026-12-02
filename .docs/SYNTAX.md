# Syntax

Rules stack in three layers. `.editorconfig` is the baseline every file obeys,
`.docs/syntax/DEFAULT.md` adds what every language in this repository shares, and each
language file records only its additions and departures. Before writing or editing any
source file, read `DEFAULT.md` and then the file for the language you are touching;
the baseline is summarised below so you rarely need to open it.

| Writing      | Read                                                                                                           |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| Any file     | `.editorconfig` — baseline: UTF-8, LF line endings, 4-space indent, no final newline, no line-length limit     |
| Any language | `.docs/syntax/DEFAULT.md` — indentation, braces, spacing, quoting, trailing commas, naming, comments, packing, literal layout, statement flow, block opening gap |
| PHP          | `.docs/syntax/PHP.md` — optional type hints, docblocks, CakePHP underscore methods, constants                   |
| TypeScript   | `.docs/syntax/TYPESCRIPT.md` — deliberate loose typing, `name : type` spacing, import specifiers, `#src/` alias |
| SCSS         | `.docs/syntax/SCSS.md` — flat BEM selectors, block names from the View class, helpers import, forward chain     |

Every rule in the syntax files was measured against the existing codebase. Follow the
measured convention even where it contradicts general language advice; the files say
so explicitly where that happens (loose TypeScript types, absent PHP type hints,
unnested SCSS).

`.editorconfig` is a JetBrains export: beyond the universal keys above it carries
`ij_*` formatter settings per language. Where a syntax file and the editor config
disagree, the syntax file wins, because it was measured against the code and the
export was not.

Keep edits to the convention you are asked for. Tightening a type, adding a type hint,
or nesting a selector as a drive-by improvement is a departure from the measured rules,
not a cleanup.