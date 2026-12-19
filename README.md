# ZYNORA Android starter (v0.1)

This package wraps the existing ZYNORA responsive React/Vite prototype with Capacitor and includes a GitHub Actions workflow that builds a debug APK in the cloud. It is designed so the project can be uploaded from an Android phone; Android Studio is not required on the phone.

## Build an APK using only your Android phone

1. Download and extract `ZYNORA-Android-Starter-v0.1.zip` on your phone.
2. In a browser, sign in to GitHub and create a **new private repository** (for example, `zynora-app`).
3. Upload the extracted project files and folders to the repository root. Make sure `.github/workflows/build-android.yml` is included. If GitHub's mobile upload page hides dot-folders, use GitHub's web interface in Chrome with **Desktop site** enabled.
4. Open the repository's **Actions** tab. If prompted, enable GitHub Actions.
5. Select **Build ZYNORA Android APK** and tap **Run workflow** (or push to `main` to trigger it automatically).
6. When the run finishes successfully, open that workflow run, scroll to **Artifacts**, and download `ZYNORA-debug-APK`.
7. Extract the artifact ZIP and tap `app-debug.apk` to install. Android may ask you to allow installs from that browser/files app; only enable this for the file you built from your own repository.

## Important

- This creates a **debug/test APK**, not a Play Store-ready signed release. A signed release requires a protected signing key and additional release configuration.
- The current app is a front-end prototype. Posts and interactions are demo/local state; no real user accounts, server database, real-time chat, media uploads, push notifications, calls, or full translations are connected.
- Do not collect real user data or publish this prototype as a production social network until authentication, backend, privacy/security, moderation/reporting, accessibility, and legal requirements are implemented and tested.
- Keep the GitHub repository private while developing if you do not want the source publicly visible.
