# ComplyLens ANZ

Camera-assisted product compliance triage for Australia and New Zealand.

This is an Android-installable PWA. It can be hosted over HTTPS, opened in Android Chrome, and installed to the home screen. The app uses the phone camera, captures or uploads a product image, accepts a confirmed product label, and returns testing, certification, registration and labelling requirements by product family.

## Run locally

```powershell
node server.mjs
```

Open `http://localhost:4173`.

Camera access requires HTTPS on real devices, except for localhost. For Android testing on the same Wi-Fi network, serve with HTTPS or tunnel through a secure URL.

## Android deployment

1. Host these files on an HTTPS site.
2. Open the site in Android Chrome.
3. Use Install app from the browser menu.
4. For Play Store distribution, wrap the hosted PWA as a Trusted Web Activity using Bubblewrap or Android Studio.

## Vision identification

The app can identify from a captured image in two ways:

- Browser-side MobileNet image classification, loaded from jsDelivr when an image is analysed.
- A private Vision endpoint, for higher accuracy and product-specific recognition.

Client apps should not contain private API keys.

Use the Vision endpoint field to point at a secure server endpoint that accepts:

```json
{
  "image": "data:image/jpeg;base64,...",
  "currentLabel": "optional user label",
  "notes": "optional notes",
  "requestedOutput": {
    "label": "short product category",
    "confidence": "number from 0 to 1",
    "tags": ["electrical", "wireless", "buttonBattery"]
  }
}
```

The endpoint should return:

```json
{
  "label": "phone charger",
  "confidence": 0.88,
  "tags": ["electrical"]
}
```

If no endpoint is configured and the browser cannot load the image model, the app still works from the confirmed product label, notes and attributes.

For production, self-host the TensorFlow.js and MobileNet files or replace them with a private vision service so the classifier is not dependent on a public CDN.

## Compliance scope

The bundled rule base was reviewed on 12 May 2026 and covers baseline requirements from:

- ACCC Product Safety
- EESS
- ACMA
- WorkSafe New Zealand
- Radio Spectrum Management New Zealand
- Product Safety New Zealand
- New Zealand Commerce Commission
- EPA New Zealand
- Medsafe
- AICIS
- FSANZ
- WELS
- GTRC

This is a triage tool, not legal advice or regulator approval. Product classification, exact standards, exemptions, transition dates and local requirements must be confirmed before supply.
