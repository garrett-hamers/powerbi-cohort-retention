# Private Repository Operations

Atlyn Cohort Retention's GitHub source repository may be private while its
Microsoft AppSource offer is managed separately. Changing GitHub visibility is
an owner or administrator action; it is not implemented in source code and
must not be simulated by changing Partner Center offer or plan visibility.

## Invariants

- Do not change the AppSource offer's visibility or pricing as part of a
  GitHub repository change. Partner Center must establish the offer's current
  publication state; repository history alone is not evidence that it is
  published or publicly discoverable.
- Preserve the visual display name, GUID, package filename, version contract,
  API version, and packaged behavior for a privacy-only transition.
- Keep the lowercase `certification` branch readable. Do not force-push,
  rewrite, or replace it merely because the source repository becomes private.
- Never claim Microsoft certification, Partner Center approval, or publication
  from repository files alone.
- Never commit passwords, tokens, recovery codes, collaborator credentials, or
  other access secrets.

## Verified repository evidence and boundary

On 2026-08-26, the remote lowercase `certification` branch resolved to:

```text
f33a9dc672f59bed9e21536784c4ef2a93b3afd6
```

That commit's source metadata was verified as visual version `1.0.1.0`,
package version `1.0.1`, and Power BI API `5.11.0`. Its dossier records the
historical `1.0.1.0` package as SHA-256
`8b05ff89d5a57282e052f74ceb286695100930e02d6413c414ff085dd83f6de5` at
21,827 bytes.

This is Git history and repository documentation, not an authenticated
Microsoft certification record. The commit message's use of "certified" is
not proof of certification, and the existing historical statements that the
visual was not certified or published must remain unchanged without
authenticated evidence. Current `main` differs from that branch in 29 files
and carries version `1.0.3.0`; exact reviewed-commit and package parity is
therefore unresolved. Partner Center must confirm which source commit,
package SHA-256, version, and API version were actually reviewed, and whether
an offer or artifact was ever published.

The `gitHubUrl` in `pbiviz.json` intentionally identifies the source repository.
It may require authentication after the visibility change and must not be used
as the public support, privacy, or terms URL.

## Owner checklist before changing visibility

- [ ] Authenticate the Microsoft review record and record the exact reviewed
      source commit, `.pbiviz` SHA-256, package version, and API version outside
      the repository.
- [ ] Confirm whether the reviewed state is the lowercase `certification`
      branch at `f33a9dc...` / `1.0.1.0` or a different commit. Do not promote
      current `main` or rewrite `certification` based on repository evidence
      alone.
- [ ] Add any Microsoft-requested validation account or read-only collaborator
      to the private repository with least privilege. Verify access to the
      exact reviewed branch and package inputs.
- [ ] Confirm the lockfile uses public npm registry packages only. A clean
      checkout must be able to run `npm ci` without private package credentials.
- [ ] In Partner Center, verify that the support, privacy, and terms/EULA URLs
      are publicly reachable without GitHub authentication:
      `https://www.atlynco.com/docs/faq`,
      `https://www.atlynco.com/legal/privacy`, and
      `https://www.atlynco.com/legal/terms`.
- [ ] Test those URLs from a signed-out or private browser window and have
      Partner Center confirm the AppSource offer's current publication state.

## Visibility change and follow-up

1. The owner changes the GitHub repository visibility to private in repository
   settings. Do not alter source, package, certification, or Partner Center
   offer settings as part of that visibility change.
2. Using the Microsoft validation account, verify access to the exact lowercase
   `certification` branch, package inputs, and reviewed artifact.
3. From a clean checkout of the reviewed source, run `npm ci`, `npm test`,
   `npm run typecheck`, `npm run eslint`, `npm run build`, and `npm run package`.
   Keep generated `dist/` and coverage output out of commits.
4. Recheck the AppSource listing and all public support/legal endpoints after
   the visibility change.

## Future releases

A functional or package-content change is a separate release decision. Bump the
four-part version consistently in `package.json`, `pbiviz.json`, documentation,
and version assertions, then promote the exact reviewed source and package
state to `certification` only when Microsoft requires it. A privacy-only
transition must not regenerate a package or rewrite the certification branch.
