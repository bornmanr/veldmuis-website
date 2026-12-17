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

Do not add comments to code or configuration files unless they are required
for tooling, licensing, or generated-file syntax. Put explanations and
rationale in markdown documentation instead.

The package map reads generated package data from
`veldmuis/docs/package-map.json` at runtime. Regenerate that file in the
veldmuis repository after package or installer changes; the curated map content
in `public/package-map.html` remains the fallback and annotation layer.
