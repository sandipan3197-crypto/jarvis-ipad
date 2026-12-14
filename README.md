# JARVIS iPad Starter — Build 0.1

This is a working front-end prototype, not yet a connected AI assistant.

## Included
- Responsive JARVIS dashboard for iPad
- Text command interface and local demo command responses
- Microphone input where the browser exposes Web Speech recognition
- Spoken responses using browser text-to-speech where supported
- Installable web-app metadata and basic offline shell cache
- Quick command tiles and activity log

## Important limitations
- No AI provider is connected.
- No cloud or persistent long-term memory is configured.
- No Apple Calendar, Reminders, Files, Mail or other account permissions are connected.
- Browser speech recognition support varies. It may not be available in iPad Safari.
- iPadOS does not allow a web app to freely control other apps or run arbitrary background tasks.

## Run locally for preview
Open `index.html` in a desktop browser. Service-worker installation and Home Screen installation require a secure HTTPS origin (or localhost).

## Publish free with GitHub Pages
1. Create a GitHub account/repository named `jarvis-ipad`.
2. Upload the contents of this folder to the repository root.
3. In repository Settings → Pages, select deploy from the `main` branch and `/ (root)`.
4. Wait for the Pages URL to appear.
5. Open that HTTPS URL in Safari on the iPad.
6. Tap Share → Add to Home Screen. Keep “Open as Web App” enabled, then tap Add.

Apple's guide: https://support.apple.com/guide/ipad/open-as-web-app-ipad8f1f7a29/27/ipados/27

## Next implementation stages
1. Deploy and test this shell on the iPad.
2. Build Apple Shortcuts for Add Reminder, Today's Calendar, and Open Legal Workspace.
3. Add a secure backend (never put API keys in app.js or other browser files).
4. Add an AI provider adapter and opt-in memory store.
5. Add document workflows and a separate legal workspace with client confidentiality safeguards.

## Free-first policy
Do not assume ChatGPT access includes API credits. Keep the AI provider replaceable. Avoid putting secrets in client-side code. Any cloud AI provider may impose usage limits or require payment.
