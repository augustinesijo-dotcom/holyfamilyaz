# Holy Family Next.js website

A static Next.js website for Holy Family Syro-Malabar Catholic Church with Firebase-backed page text, image uploads, and an admin-only dashboard.

## Features

- Fixed navigation and page structure
- Firestore-managed text content for every public page
- Google Cloud Storage uploads through Firebase Storage
- Firebase Authentication with admin custom claims
- Static export for Firebase Hosting
- Responsive public pages and admin dashboard

## Local setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env.local` and add your Firebase web app values:

   ```sh
   cp .env.example .env.local
   ```

3. Run the development server:

   ```sh
   npm run dev
   ```

4. Open `http://localhost:3000/admin` for the dashboard.

## Firebase setup

Create a Firebase project and enable:

- Authentication with Email/Password
- Cloud Firestore
- Firebase Storage

Add your Firebase web configuration values to `.env.local`.

Deploy the rules:

```sh
firebase deploy --only firestore:rules,storage
```

## Admin-only access

The dashboard checks the Firebase Auth custom claim `admin: true`. Set the claim with a Firebase Admin service account:

```sh
export GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/service-account.json
npm run set-admin -- admin@example.com
```

Or pass a Firebase UID:

```sh
npm run set-admin -- <firebase-user-uid>
```

The user must sign out and sign in again after the claim is added.

## Editing content

Open `/admin`, sign in with an admin account, select a page, edit its fields, and choose **Save Page**.

Page content is stored in Firestore:

- `siteContent/<page-slug>`

The public pages read those documents and fall back to the built-in defaults if a document does not exist.

## Uploading images

The dashboard uploads images to Firebase Storage under `site-images/<asset-key>/`.

Upload a logo, parish photo, or homepage hero images. Asset URLs are stored in:

- `siteAssets/assets`

The public header and homepage read those URLs.

## Build and deploy

Create the static export:

```sh
npm run build
```

The static website is generated in `out/`.

Deploy Firebase Hosting:

```sh
firebase deploy --only hosting
```

`firebase.json` uses `out/` as the Hosting public directory.
