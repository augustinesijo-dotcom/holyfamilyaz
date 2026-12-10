# Holy Family parish website

A responsive, multipage static website for Holy Family Syro-Malabar Catholic Church. The site uses original copy and local image slots; it does not bundle text or images from the reference websites.

## Pages

- `public/index.html` — home
- `public/about.html` — parish introduction
- `public/worship.html` — worship and sacraments
- `public/ministries.html` — parish ministries
- `public/events.html` — news and events
- `public/contact.html` — contact and visitor information

## Add parish photos

Copy your photos into `public/uploads/`. The homepage uses these optional filenames:

- `church-hero.jpg` for the large welcome banner
- `ministry-community.jpg` for ministry card backgrounds

If either image is absent, a color background is shown instead. You can use other image names by changing the paths in `public/styles.css`.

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

Before publishing, confirm the parish's current worship schedule and contact details, then update `public/worship.html` and `public/contact.html`. Add current bulletin links and event dates to `public/events.html`.
