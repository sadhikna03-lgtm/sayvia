# Mr.Speechie on Google Play

1. Host the app on HTTPS (your domain). Run `node server.js` behind HTTPS, with SMTP set (see README).
2. Check at https://www.pwabuilder.com : enter your URL. Manifest, service worker and icons are already in `public/`.
3. In PWABuilder choose Android > Google Play. Package id example: `com.yourname.mrspeechie`. Create a signing key and keep it safe (back it up). Download the .aab.
4. Put the signing key's SHA-256 fingerprint in `public/.well-known/assetlinks.json` (and the same package name), redeploy. Without it a browser bar shows on top.
5. Play Console (one-time fee, ID check). New personal accounts: closed test with 12 testers for 14 days before Production.
6. Store listing: description, 512px icon, 2+ phone screenshots, 1024x500 feature graphic.
7. Policy forms: privacy policy URL, Data safety, content rating, target audience (children => Families Policy), ads declaration.
8. Paid plans for digital features inside the app must use Google Play Billing.
9. ARASAAC pictures are CC BY-NC-SA (non-commercial): get permission or remove before charging money.
10. Upload .aab to Internal/Closed testing, then Production, and submit for review.
