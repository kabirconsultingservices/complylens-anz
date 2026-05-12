# Deploy ComplyLens ANZ On An Android Phone

This guide shows you how to put ComplyLens ANZ on an Android phone.

The app is a Progressive Web App, also called a PWA. That means it can run from a website and install onto your Android home screen like an app. You do not need to build a native Android app for the first deployment.

The simplest path is:

1. Upload the app files to an HTTPS website.
2. Open that website in Android Chrome.
3. Install the app to the phone home screen.

Important: Android Chrome requires HTTPS for camera access. A normal `http://` website may load, but the camera will usually be blocked.

## Recommended Beginner Path

Use GitHub Pages if you have never hosted a website before and want a free HTTPS link.

You do not need to install Git. You can do everything through the GitHub website.

## What You Need

- A computer with the app folder.
- An Android phone with Chrome installed.
- A GitHub account.
- Internet access.

The app folder is:

```text
C:\Users\faysal.kabir\Documents\Codex\2026-05-12\build-an-app-that-can-be
```

The important files are:

```text
index.html
styles.css
app.js
compliance-data.js
manifest.webmanifest
service-worker.js
icon.svg
README.md
DEPLOY_ANDROID.md
```

## Option A: Deploy With GitHub Pages

This is the easiest complete path if you have never used GitHub.

### Step 1: Create A GitHub Account

1. Go to:

```text
https://github.com
```

2. Click **Sign up**.
3. Enter your email address.
4. Create a password.
5. Choose a username.
6. Complete GitHub's verification steps.
7. Sign in to GitHub.

Your username will become part of your app website address.

For example, if your username is `faysal-demo` and your repository is called `complylens-anz`, your site will usually be:

```text
https://faysal-demo.github.io/complylens-anz/
```

### Step 2: Create A New Repository

A repository is just a project folder stored on GitHub.

1. After signing in, click the **+** button near the top-right of GitHub.
2. Click **New repository**.
3. In **Repository name**, enter:

```text
complylens-anz
```

4. Choose **Public**.

GitHub Pages is easiest with a public repository. You can use private repositories on some paid plans, but public is simpler for a first deployment.

5. Do not worry about the advanced options.
6. Click **Create repository**.

### Step 3: Upload The App Files

You should now see a mostly empty repository page.

1. Click **uploading an existing file**.

If you do not see that link, click **Add file** and then **Upload files**.

2. Open this folder on your computer:

```text
C:\Users\faysal.kabir\Documents\Codex\2026-05-12\build-an-app-that-can-be
```

3. Select these files:

```text
index.html
styles.css
app.js
compliance-data.js
manifest.webmanifest
service-worker.js
icon.svg
README.md
DEPLOY_ANDROID.md
```

4. Drag the selected files into the GitHub upload area.
5. Wait until GitHub finishes uploading them.
6. Scroll down to **Commit changes**.
7. In the message box, type:

```text
Initial ComplyLens ANZ app upload
```

8. Click **Commit changes**.

Commit means save this version of the project on GitHub.

### Step 4: Turn On GitHub Pages

1. In your repository, click **Settings**.
2. In the left menu, click **Pages**.
3. Under **Build and deployment**, find **Source**.
4. Select **Deploy from a branch**.
5. Under **Branch**, choose:

```text
main
```

6. In the folder dropdown beside it, choose:

```text
/ (root)
```

7. Click **Save**.

GitHub will now publish your website. This can take one to five minutes the first time.

### Step 5: Find Your GitHub Pages URL

Stay on the **Settings > Pages** screen.

After a short wait, GitHub should show a message like:

```text
Your site is live at https://your-username.github.io/complylens-anz/
```

Open that link on your computer first and check that ComplyLens ANZ loads.

If the page shows a 404 error, wait a few more minutes and refresh.

### Step 6: Install On Your Android Phone

On the Android phone:

1. Open Chrome.
2. Type or paste your GitHub Pages URL.
3. Wait for the app to load.
4. Tap the three-dot menu in Chrome.
5. Tap **Install app**.

If you do not see **Install app**, tap **Add to Home screen**.

6. Accept the install prompt.
7. Go to your phone home screen.
8. Open **ComplyLens ANZ**.

### Step 7: Test The Camera

Inside the installed app:

1. Tap **Start**.
2. Allow camera permission.
3. Point the camera at a product.
4. Tap **Capture**.
5. Confirm or edit the product name.
6. Tick any relevant attributes.
7. Tap **Analyse**.

If the camera does not open, check that the address starts with:

```text
https://
```

GitHub Pages gives you HTTPS automatically.

## Updating The App On GitHub Later

Use these steps when you change app files and want the phone to get the latest version.

### Step 1: Open The Repository

1. Go to:

```text
https://github.com
```

2. Sign in.
3. Open your `complylens-anz` repository.

### Step 2: Upload Replacement Files

1. Click **Add file**.
2. Click **Upload files**.
3. Drag in the changed files from your computer.
4. GitHub will ask whether to replace existing files. Continue.
5. Scroll to **Commit changes**.
6. Enter a short message, for example:

```text
Update compliance guide
```

7. Click **Commit changes**.

### Step 3: Wait For GitHub Pages

GitHub Pages usually updates within a few minutes.

Open your site again and refresh.

If your phone still shows old content, the app cache may be holding the previous version. See the troubleshooting section below.

## Option B: Quick Test With A Temporary Secure Link

Use this when you want to test the current local files without uploading them permanently.

### Step 1: Start The Local App

Open PowerShell in the project folder and run:

```powershell
cd C:\Users\faysal.kabir\Documents\Codex\2026-05-12\build-an-app-that-can-be
node server.mjs
```

The app runs on your computer at:

```text
http://localhost:4173
```

### Step 2: Create An HTTPS Tunnel

Use a tunnel provider such as Cloudflare Tunnel, ngrok, or a similar service.

Point the tunnel to:

```text
http://localhost:4173
```

The tunnel service should give you an HTTPS URL.

### Step 3: Install On Android

On the phone:

1. Open the HTTPS tunnel URL in Chrome.
2. Use Chrome menu > **Install app** or **Add to Home screen**.
3. Open the installed app.
4. Test the camera.

Keep the PowerShell server and tunnel running while you use this test deployment.

## Option C: Play Store-Style Android App

Use this later if you want a real Android package rather than only a browser-installed PWA.

The usual path is a Trusted Web Activity:

1. Host the app on HTTPS.
2. Confirm the PWA manifest and service worker work.
3. Create a Trusted Web Activity wrapper with Bubblewrap or Android Studio.
4. Generate an Android App Bundle.
5. Sign the bundle.
6. Publish through Google Play Console or install directly for testing.

The web app still loads from your HTTPS URL, but Android presents it like a native app.

For your first deployment, GitHub Pages plus Android Chrome install is much easier.

## Production Vision Setup

The current app has two image-recognition paths:

- Browser-side MobileNet fallback for broad image classification.
- A private Vision endpoint for better product recognition.

For production, use a private server endpoint. Do not put API keys inside `app.js`.

The app sends this JSON to the endpoint:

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

Supported tags are:

```text
electrical
wireless
buttonBattery
childProduct
food
cosmetic
therapeutic
gas
water
hazardous
```

## Pre-Deployment Checklist

Before using the app for real compliance work:

- Host over HTTPS.
- Test camera permission on Android Chrome.
- Test install from Chrome.
- Open once offline to confirm the cached app shell loads.
- Confirm the product category manually before relying on output.
- Review the compliance rule base regularly.
- Replace or self-host the browser-side image model if you do not want CDN dependency.
- Add a private vision endpoint for better product identification.
- Add a review workflow for compliance professionals before commercial use.

## Common Problems

### Camera Does Not Open

Use HTTPS. Android Chrome blocks camera access on normal `http://` pages.

GitHub Pages uses HTTPS automatically.

### GitHub Pages Shows A 404 Page

Wait a few minutes and refresh.

Then check:

- The file is called `index.html`.
- `index.html` is in the root of the repository, not inside another folder.
- Settings > Pages is set to branch `main` and folder `/ (root)`.

### Phone Opens The Site But Cannot Install It

Check that these files are reachable:

```text
/manifest.webmanifest
/service-worker.js
/icon.svg
```

Then reload the page and try Chrome menu > **Install app** again.

### App Shows Old Content After Uploading Changes

The app uses a service worker cache.

To force phones to get a new version:

1. Open `service-worker.js`.
2. Change this line to a new version number:

```javascript
const CACHE_NAME = "complylens-anz-v3";
```

3. Upload the changed `service-worker.js` to GitHub.
4. Wait a few minutes.
5. On the phone, close the installed app and reopen it.

### Image Detection Is Too Broad

MobileNet is a general image classifier. For product compliance, use the Vision endpoint and always keep the user confirmation step.

### You Uploaded A Whole Folder And The App Does Not Load

GitHub Pages needs `index.html` at the top level of the published repository.

If your repository shows a folder first, and the app files are inside it, move the files up so `index.html` is visible immediately when you open the repository.
