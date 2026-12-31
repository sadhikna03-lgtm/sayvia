# Mr.Speechie

## Run
`node server.js` (Node 18+, no npm install needed), then open http://localhost:3000

## Sign-in (email + 6-digit code)
Everyone signs in with their email and a 6-digit code. The admin account is `sadhikna03@gmail.com`
(change it with the `ADMIN_EMAIL` environment variable). After sign-in there is a home page with two columns:
**SAYVIA AAC** (the app) and **SAYVIA THERAPY** (teletherapy booking; the admin also sees all requests).

### Sending the code by email
Set these environment variables before `node server.js` (SMTP over TLS, usually port 465):

    SMTP_HOST=smtp.gmail.com SMTP_PORT=465 SMTP_USER=you@gmail.com SMTP_PASS=<app password> SMTP_FROM="Mr.Speechie <you@gmail.com>" node server.js

For Gmail use an App Password (Google account, Security, 2-Step Verification, App passwords).
Without SMTP the code is printed in the server console (development only).

### Safety built in
Codes expire after 10 minutes, work once, allow 5 tries, and are stored only as hashes.
Requests are rate limited. Sessions last 30 days and can be ended with Log out.
Each account's vocabulary, backups and requests are separate (`data/`). Use HTTPS when you put this on the internet.

## Built-in voices for every language (no phone settings)

Run this once on a computer with internet. It records every built-in card in Hindi, Tamil, Telugu, Malayalam, Marathi and Kannada into `public/voices/<language>/<card id>.mp3`:

```
GOOGLE_TTS_KEY=your-key node pregen.js
```

(`TTS_FREE=1 node pregen.js` also works for a quick unofficial test.) Keep the `public/voices` folder with the app. The app then plays these files first, so those cards speak in every language on any phone, even offline. Existing files are skipped on re-runs. Cards you add yourself still use the online voice or the device voice, and English is spoken after as set in Settings, Speak in.

## Voices for all languages
Every card speaks in the chosen language (English, Hindi, Tamil, Telugu, Malayalam, Marathi, Kannada).
1. The app first uses a voice installed on the device (fast, works offline).
2. If the device has none for that language, it uses an **online voice** from the server (needs the setup below).
3. If that is not available either, it speaks the English name and shows a short message.

Check what each device has in **Menu, Voices** (each language shows a tick or cross and has test buttons).
To add a device voice, install the language in the device's text-to-speech settings.

### Online voices (optional, works on any device)
Create a Google Cloud API key with the Text-to-Speech API enabled, then start the server with it:

    GOOGLE_TTS_KEY=<your key> node server.js

Spoken phrases are saved in `data/tts/`, so each phrase is only requested once. The key stays on the server.
In Settings you can choose the voice source: Auto, Device only, or Online only.

## Cards on one screen
Use the ▦ button next to the Home path (or Menu, Cards on screen): choose 1 to 75 (0 = Auto).
Landscape fits up to 15 in a row and 5 rows. Cards and folders are always rectangles with their names.

## Voice on folders
Folders and cards both have "Speak when tapped" (Default / Yes / No) and an optional recorded voice.
Settings has "Speak a folder name when tapped" for the default.

## Quick test of online voices without a Google key
    TTS_FREE=1 node server.js
This uses Google Translate's unofficial voice endpoint (short phrases, may be rate limited or stop working).
For real use, set `GOOGLE_TTS_KEY` instead.

## Picking a language
Choosing a language says "hello" in that language, and every card and the Speak button then speak in it.
If the device has no voice for it, the online voice is used; if the server has none, the app speaks English and says so.

## Speak in (Settings)
Choose what is spoken for each card and the Speak button: the selected language then English (default), the selected language only, or English only.

## Admin and user accounts

The admin is the email in `ADMIN_EMAIL` (default `sadhikna03@gmail.com`). To use a different admin, start the server with `ADMIN_EMAIL=you@example.com node server.js`.

- Every person signs in with their own email and a 6-digit code. They only see and change their own cards, folders and settings.
- After signing in, the admin sees a button **All accounts (admin)** on the welcome screen. It lists every email that has signed in, with the number of cards, how many were added, and when it was last edited.
- Choose an account to open it. A red bar shows **Editing: that email**. Everything the admin changes is saved to that account. **Back to my account** returns to the admin's own cards.
- The server blocks everyone else from the account list and from other people's data. Each admin edit is also recorded in `data/requests.jsonl`.
- Accounts appear in the list from the time they sign in after this update.

## Subscription payments (Razorpay)

Plans are Monthly (30 days) and Yearly (365 days). Set these in Render (Environment) and redeploy:

    RAZORPAY_KEY_ID=rzp_live_xxxx        (Razorpay dashboard, Settings, API keys)
    RAZORPAY_KEY_SECRET=xxxx
    PRICE_MONTHLY=199                    (rupees, your price)
    PRICE_YEARLY=1499
    RAZORPAY_WEBHOOK_SECRET=xxxx         (optional but recommended)

Webhook (optional): in Razorpay, Settings, Webhooks, add `https://YOUR-SITE/api/pay/webhook`, events `payment.captured` and `order.paid`, and use the same secret as RAZORPAY_WEBHOOK_SECRET. It activates the plan even if the user closes the app right after paying.

Until the key and both prices are set, the Plans screen keeps the old behaviour (choosing a plan only records the choice).
The plan is stored on the server (data/users.json) and checked again each time the app opens. Keep `data/` on a persistent disk.
Google Play note: digital subscriptions sold inside an app installed from Google Play must use Google Play Billing, not Razorpay.
