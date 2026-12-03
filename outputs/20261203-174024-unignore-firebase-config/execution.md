# Execution

- Status: complete

## Changes

- Removed `/google-services.json` from `.gitignore`.
- Kept `/credentials/` and `/credentials.json` ignored because they may contain private signing keys.
- Did not stage or read any credential file.

## Commands and results

- `git check-ignore -q google-services.json` — confirmed it is not ignored.
- `git check-ignore -v credentials.json` — confirmed signing credentials remain ignored.
- `git ls-files --error-unmatch google-services.json` — confirmed the file is not tracked or staged.
- `git diff --check` — passed.

## Deviations, failures, and blockers

- The root `google-services.json` now appears as untracked. It must be deliberately added and committed before Git-based EAS uploads can include it.
