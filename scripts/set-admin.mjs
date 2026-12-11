import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const identifier = process.argv[2];

if (!identifier) {
  console.error("Usage: npm run set-admin -- <email-or-uid>");
  process.exit(1);
}

initializeApp({ credential: applicationDefault() });

const auth = getAuth();
const user = identifier.includes("@")
  ? await auth.getUserByEmail(identifier)
  : await auth.getUser(identifier);

await auth.setCustomUserClaims(user.uid, {
  ...user.customClaims,
  admin: true
});

console.log(`Admin custom claim added to ${user.email ?? user.uid}.`);
