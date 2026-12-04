# Execution

- Status: complete

## Changes

- Added `app.config.js` to use `GOOGLE_SERVICES_JSON` as `android.googleServicesFile`, with the existing local app.json path as fallback.
- Explicitly selected the `development` EAS environment for the development build profile.
- Kept `/credentials/`, `/credentials.json`, and `/google-services.json` ignored; clarified the EAS file-variable workflow in `.gitignore`.
- Preserved `.env.example`, which documents other local API and Maps settings.
- Uploaded the local Firebase config as project-scoped `GOOGLE_SERVICES_JSON`, type File, visibility Secret, for the `development` EAS environment.

## Commands and results

- `npx expo config --type public --json` with `GOOGLE_SERVICES_JSON` set — resolved to the supplied path.
- Same config command without the variable — resolved to `./google-services.json`.
- `git check-ignore -v credentials.json google-services.json` — both remain ignored.
- `eas.json` JSON parse — passed.
- `eas env:list --environment development` — confirmed the variable exists without reading its value.
- `git diff --check` — passed.

## Deviations, failures, and blockers

- Did not remove the ignore rules or commit credential files. `credentials.json` may contain private signing material; EAS remote credentials should be used instead.
- EAS build was not run; only the requested environment variable setup was performed.
