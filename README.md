# Firebase Realtime Database Chat Demo

A small, static chat page built with HTML, browser JavaScript modules, and the Firebase Realtime Database SDK. Messages are streamed from `/messages` and new messages are written directly to Firebase.

## Run locally

No build step or package installation is required. From this directory, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Firebase setup

The browser app uses the Firebase web configuration in [`index.js`](./index.js). Replace it with the configuration for your Firebase web app if using a different project, and ensure the Realtime Database is enabled and points to the intended database. The Firebase web API key is client configuration, not a service-account credential; never put service-account keys or other privileged credentials in browser code.

This demo currently uses the Realtime Database without Firebase Authentication. Its reads and writes therefore depend on the database's security rules. Review those rules in the Firebase console before making the site public; do not use unrestricted production read/write rules. No Firebase rules or Authentication configuration are included in this repository.

If Firebase Authentication is added later, add the GitHub Pages host (`blindedbraille.github.io`) to Firebase Authentication's authorized domains. This host allow-list is not used by the current demo because it does not initialize Firebase Authentication.

## Deploy to GitHub Pages

The site is static and needs no bundling. The included GitHub Actions workflow deploys the repository root to Pages whenever a commit is pushed to `main` (and supports manual runs). Relative asset URLs keep the page and `index.js` working under the project-site path `/firebase-demo-chat/`.

In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The first deployment must complete before the site is available at:

<https://blindedbraille.github.io/firebase-demo-chat/>
