# Holy Family parish website

A responsive, multipage static website for Holy Family Syro-Malabar Catholic Church. The site uses original copy and local image slots; it does not bundle text or images from the reference websites.

## Pages

- `public/index.html` — home
- `public/about.html` — parish history
- `public/services.html` — church services and sacraments
- `public/ministries.html` — parish ministries
- `public/catechism.html` — formation
- `public/i-am-new.html` — I Am New landing page
- `public/welcome.html` — pastor welcome
- `public/registration.html` — Catholic parish registration application
- `public/how-do-i.html` — sacramental and parish guidance menu
- `public/baptism.html` — child baptism guidance
- `public/holy-communion.html` — Holy Communion preparation guidance
- `public/marriage.html` — marriage preparation guidance
- `public/funeral.html` — funeral preparation guidance
- `public/giving.html` — giving
- `public/contact.html` — contact and visitor information

## Manage parish pictures

Open `public/photo-manager.html` to select a church logo and ten parish pictures. The browser stores them locally and applies them to the homepage. For a public deployment, use approved pictures and publish the website files.

The current church logo is stored at `public/images/logo.svg`. Upload guidance is available in `public/images/uploads/README.txt`.

## Preview locally

Open `public/index.html` in a browser, or serve the project folder with any static file server. Use the site navigation to move between pages. No build step or npm dependencies are required.

## Deploy with Firebase Hosting on Google Cloud

1. Create or select a Google Cloud project and enable Firebase for it in the [Firebase console](https://console.firebase.google.com/).
2. Install the Firebase CLI, sign in, and deploy from this folder:

   ```sh
   npm install -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy --only hosting
   ```

3. Use the Hosting URL shown after deployment. To connect a custom domain, add it in Firebase Hosting and follow its DNS instructions.

Before publishing, confirm the parish's current worship schedule and contact details, then update `public/services.html` and `public/contact.html`. Add current bulletin links and event dates to `public/events.html`.
