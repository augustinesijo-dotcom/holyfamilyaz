"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { FirebaseError } from "firebase/app";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getFirebaseServices } from "@/lib/firebase";
import {
  PAGE_LABELS,
  PAGE_SLUGS,
  getDefaultContent,
  mergePageContent,
  type PageContent,
  type PageSlug
} from "@/lib/content";

type SiteAssets = Record<string, string>;

const assetKeys = ["logo", "parish", ...Array.from({ length: 10 }, (_, index) => `hero${index + 1}`)];

function errorMessage(error: unknown) {
  if (error instanceof FirebaseError) return error.message;
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

export function AdminDashboard() {
  const [services] = useState<ReturnType<typeof getFirebaseServices> | null>(() =>
    typeof window === "undefined" ? null : getFirebaseServices()
  );
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<PageSlug>("home");
  const [content, setContent] = useState<PageContent>(getDefaultContent("home"));
  const [assets, setAssets] = useState<SiteAssets>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const currentLabel = useMemo(() => PAGE_LABELS[selectedSlug], [selectedSlug]);

  useEffect(() => {
    if (!services) {
      queueMicrotask(() => {
        setAuthError("Firebase configuration is missing. Add the NEXT_PUBLIC_FIREBASE_* values to enable the admin dashboard.");
        setAuthReady(true);
      });
      return;
    }
    return onAuthStateChanged(services.auth, async (user) => {
      if (!user) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }
      try {
        const token = await user.getIdTokenResult(true);
        setIsAdmin(token.claims.admin === true);
      } catch (error) {
        setAuthError(errorMessage(error));
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
  }, [services]);

  useEffect(() => {
    if (!isAdmin || !services) return;
    let active = true;
    getDoc(doc(services.db, "siteContent", selectedSlug))
      .then((snapshot) => {
        if (!active) return;
        setContent(mergePageContent(getDefaultContent(selectedSlug), snapshot.data() as Partial<PageContent> | undefined));
      })
      .catch((error) => setStatus(`Unable to load page: ${errorMessage(error)}`));
    return () => { active = false; };
  }, [isAdmin, selectedSlug, services]);

  useEffect(() => {
    if (!isAdmin || !services) return;
    getDoc(doc(services.db, "siteAssets", "assets"))
      .then((snapshot) => setAssets((snapshot.data() as SiteAssets | undefined) ?? {}))
      .catch((error) => setStatus(`Unable to load images: ${errorMessage(error)}`));
  }, [isAdmin, services]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");
    setBusy(true);
    try {
      if (!services) throw new Error("Firebase services are not ready.");
      await signInWithEmailAndPassword(services.auth, email, password);
    } catch (error) {
      setAuthError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function savePage() {
    setBusy(true);
    setStatus("");
    try {
      if (!services) throw new Error("Firebase services are not ready.");
      await setDoc(doc(services.db, "siteContent", selectedSlug), content, { merge: true });
      setStatus(`${currentLabel} saved.`);
    } catch (error) {
      setStatus(`Unable to save ${currentLabel}: ${errorMessage(error)}`);
    } finally {
      setBusy(false);
    }
  }

  async function uploadAsset(key: string, file?: File) {
    if (!file) return;
    setBusy(true);
    setStatus("");
    try {
      if (!services) throw new Error("Firebase services are not ready.");
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const storageRef = ref(services.storage, `site-images/${key}/${Date.now()}-${safeName}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      const nextAssets = { ...assets, [key]: url };
      await setDoc(doc(services.db, "siteAssets", "assets"), nextAssets, { merge: true });
      setAssets(nextAssets);
      setStatus(`${key} image uploaded.`);
    } catch (error) {
      setStatus(`Unable to upload ${key}: ${errorMessage(error)}`);
    } finally {
      setBusy(false);
    }
  }

  function updateText(field: "title" | "eyebrow" | "intro", value: string) {
    setContent((current) => ({ ...current, [field]: value }));
  }

  function updateSection(index: number, field: "heading" | "body", value: string) {
    setContent((current) => ({
      ...current,
      sections: current.sections.map((section, sectionIndex) =>
        sectionIndex === index ? { ...section, [field]: value } : section
      )
    }));
  }

  function updateBullets(index: number, value: string) {
    setContent((current) => ({
      ...current,
      sections: current.sections.map((section, sectionIndex) =>
        sectionIndex === index ? { ...section, bullets: value.split("\n").filter(Boolean) } : section
      )
    }));
  }

  function updateCta(field: "heading" | "body" | "label" | "href", value: string) {
    setContent((current) => ({ ...current, cta: { ...current.cta, [field]: value } }));
  }

  if (!authReady) return <main className="admin-shell"><p>Checking administrator access...</p></main>;

  if (!isAdmin) {
    return (
      <main className="admin-shell">
        <section className="admin-login">
          <p className="eyebrow">Administrator</p>
          <h1>Sign in to manage the website</h1>
          <p>Only Firebase users with the admin custom claim can access this dashboard.</p>
          <form onSubmit={handleLogin}>
            <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
            <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
            <button className="button" type="submit" disabled={busy}>{busy ? "Signing in..." : "Sign In"}</button>
          </form>
          {authError && <p className="admin-error" role="alert">{authError}</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="eyebrow">Website Administration</p>
          <h1>Holy Family Content Dashboard</h1>
        </div>
        <button className="button button-outline" type="button" onClick={() => services && signOut(services.auth)}>Sign Out</button>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <h2>Pages</h2>
          {PAGE_SLUGS.map((slug) => (
            <button
              key={slug}
              className={selectedSlug === slug ? "active" : undefined}
              type="button"
              onClick={() => setSelectedSlug(slug)}
            >
              {PAGE_LABELS[slug]}
            </button>
          ))}
        </aside>

        <section className="admin-editor">
          <div className="admin-editor-heading">
            <div>
              <p className="eyebrow">Editing</p>
              <h2>{currentLabel}</h2>
            </div>
            <button className="button" type="button" disabled={busy} onClick={savePage}>Save Page</button>
          </div>

          <label>Page title<input value={content.title} onChange={(event) => updateText("title", event.target.value)} /></label>
          <label>Eyebrow<input value={content.eyebrow} onChange={(event) => updateText("eyebrow", event.target.value)} /></label>
          <label>Introduction<textarea rows={4} value={content.intro} onChange={(event) => updateText("intro", event.target.value)} /></label>

          <h3>Page sections</h3>
          {content.sections.map((section, index) => (
            <fieldset key={index}>
              <legend>Section {index + 1}</legend>
              <label>Heading<input value={section.heading} onChange={(event) => updateSection(index, "heading", event.target.value)} /></label>
              <label>Body<textarea rows={4} value={section.body} onChange={(event) => updateSection(index, "body", event.target.value)} /></label>
              <label>Bullet points — one per line<textarea rows={5} value={section.bullets.join("\n")} onChange={(event) => updateBullets(index, event.target.value)} /></label>
            </fieldset>
          ))}

          <h3>Call to action</h3>
          <label>Heading<input value={content.cta.heading} onChange={(event) => updateCta("heading", event.target.value)} /></label>
          <label>Body<textarea rows={3} value={content.cta.body} onChange={(event) => updateCta("body", event.target.value)} /></label>
          <label>Button label<input value={content.cta.label} onChange={(event) => updateCta("label", event.target.value)} /></label>
          <label>Button link<input value={content.cta.href} onChange={(event) => updateCta("href", event.target.value)} /></label>

          <h3>Images in Google Cloud Storage</h3>
          <p>Upload a logo, parish photo, or one of ten homepage hero images.</p>
          <div className="asset-grid">
            {assetKeys.map((key) => (
              <div className="asset-field" key={key}>
                <label htmlFor={`asset-${key}`}>{key}</label>
                <input
                  id={`asset-${key}`}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={busy}
                  onChange={(event) => uploadAsset(key, event.target.files?.[0])}
                />
                {assets[key] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={assets[key]} alt={`${key} preview`} />
                )}
              </div>
            ))}
          </div>

          {status && <p className="admin-status" role="status">{status}</p>}
        </section>
      </div>
    </main>
  );
}
