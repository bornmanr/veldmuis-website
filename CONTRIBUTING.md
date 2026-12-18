# Contributing

Veldmuis currently has one maintainer. Pull requests provide the review and
audit trail for website changes, but an independent approval is not required
while the project has only one maintainer.

Create a short-lived branch with a neutral name, open a pull request into
`main`, review the complete diff, and wait for the required website check
before merging. Direct pushes, force pushes, and branch deletion are blocked on
`main`. Review conversations must be resolved before merge.

Before opening a pull request, run:

```sh
npm ci
npm test -- --watch=false
npm run build
```

Do not include credentials, private service URLs, or unrelated generated files.
The maintainer is the only merge authority.

## Code And Configuration Style

Keep comments brief and structural. Short section-header comments that label a
block are fine. Do not write explanatory, narrative, or rationale comments in
code or configuration files; put that context in markdown documentation
instead. Keep only comments required for tooling, licensing, or generated-file
syntax.

The package map reads generated package data from
`veldmuis/docs/package-map.json` at runtime. Regenerate that file in the
veldmuis repository after package or installer changes; the curated map content
in `public/package-map.html` remains the fallback and annotation layer.
